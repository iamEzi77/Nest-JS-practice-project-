// Test script for course enrollment/disenrollment API
const http = require('http');

// Helper function to make HTTP requests
function makeRequest(options, data = null) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: body ? JSON.parse(body) : null
                    });
                } catch (e) {
                    resolve({
                        statusCode: res.statusCode,
                        headers: res.headers,
                        body: body
                    });
                }
            });
        });

        req.on('error', reject);

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

async function runTests() {
    console.log('='.repeat(60));
    console.log('COURSE ENROLLMENT/DISENROLLMENT API TESTS');
    console.log('='.repeat(60));
    console.log();

    let studentToken = null;
    let studentId = null;
    let testCourseCode = null;

    // Test 1: Login as student to get token
    console.log('Test 1: Login as Student');
    console.log('-'.repeat(40));
    try {
        const loginResponse = await makeRequest(
            {
                hostname: 'localhost',
                port: 3000,
                path: '/login',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            },
            { email: 'student@test.com', password: 'password123' }
        );

        console.log(`Status: ${loginResponse.statusCode}`);
        if (loginResponse.statusCode === 201 || loginResponse.statusCode === 200) {
            studentToken = loginResponse.body.token;
            console.log(`✓ Login successful`);
            console.log(`Token: ${studentToken.substring(0, 20)}...`);

            // Decode JWT to get student ID (simple base64 decode of payload)
            const payload = JSON.parse(Buffer.from(studentToken.split('.')[1], 'base64').toString());
            studentId = payload.id;
            console.log(`Student ID: ${studentId}`);
        } else {
            console.log(`✗ Login failed`);
            console.log(`Response:`, loginResponse.body);
        }
    } catch (error) {
        console.log(`✗ Error:`, error.message);
    }
    console.log();

    // Test 2: Get all courses to find course codes
    console.log('Test 2: Get Available Courses (as Admin)');
    console.log('-'.repeat(40));
    try {
        // First login as admin
        const adminLoginResponse = await makeRequest(
            {
                hostname: 'localhost',
                port: 3000,
                path: '/login',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            },
            { email: 'admin@test.com', password: 'password123' }
        );

        if (adminLoginResponse.statusCode === 201 || adminLoginResponse.statusCode === 200) {
            const adminToken = adminLoginResponse.body.token;

            const coursesResponse = await makeRequest({
                hostname: 'localhost',
                port: 3000,
                path: '/courses/all',
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${adminToken}`
                }
            });

            console.log(`Status: ${coursesResponse.statusCode}`);
            if (coursesResponse.statusCode === 200) {
                console.log(`✓ Got courses`);
                if (coursesResponse.body && coursesResponse.body.length > 0) {
                    testCourseCode = coursesResponse.body[0].courseCode;
                    console.log(`Available courses:`, coursesResponse.body.map(c => `${c.courseCode} - ${c.courseName}`).join(', '));
                } else {
                    console.log('No courses found in database');
                }
            } else {
                console.log(`✗ Failed to get courses`);
                console.log(`Response:`, coursesResponse.body);
            }
        }
    } catch (error) {
        console.log(`✗ Error:`, error.message);
    }
    console.log();

    if (!studentToken || !studentId) {
        console.log('⚠ Cannot proceed with tests - no student authentication');
        return;
    }

    if (!testCourseCode) {
        console.log('⚠ Warning: No courses available for testing. Creating a test course...');
        // Would need admin token to create course
    }

    // Test 3: Enroll in courses
    console.log('Test 3: Enroll Student in Courses');
    console.log('-'.repeat(40));
    try {
        const enrollData = {
            studentId: studentId,
            courseEnrolled: testCourseCode ? [testCourseCode] : ['CS101', 'CS102'],
            courseDisEnrolled: []
        };

        const enrollResponse = await makeRequest(
            {
                hostname: 'localhost',
                port: 3000,
                path: '/courses/enroll',
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${studentToken}`
                }
            },
            enrollData
        );

        console.log(`Status: ${enrollResponse.statusCode}`);
        console.log(`Request:`, JSON.stringify(enrollData, null, 2));
        if (enrollResponse.statusCode === 200) {
            console.log(`✓ Enrollment successful`);
            console.log(`Response:`, enrollResponse.body);
        } else {
            console.log(`✗ Enrollment failed`);
            console.log(`Response:`, enrollResponse.body);
        }
    } catch (error) {
        console.log(`✗ Error:`, error.message);
    }
    console.log();

    // Test 4: Disenroll from courses
    console.log('Test 4: Disenroll Student from Courses');
    console.log('-'.repeat(40));
    try {
        const disenrollData = {
            studentId: studentId,
            courseEnrolled: [],
            courseDisEnrolled: testCourseCode ? [testCourseCode] : ['CS101']
        };

        const disenrollResponse = await makeRequest(
            {
                hostname: 'localhost',
                port: 3000,
                path: '/courses/enroll',
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${studentToken}`
                }
            },
            disenrollData
        );

        console.log(`Status: ${disenrollResponse.statusCode}`);
        console.log(`Request:`, JSON.stringify(disenrollData, null, 2));
        if (disenrollResponse.statusCode === 200) {
            console.log(`✓ Disenrollment successful`);
            console.log(`Response:`, disenrollResponse.body);
        } else {
            console.log(`✗ Disenrollment failed`);
            console.log(`Response:`, disenrollResponse.body);
        }
    } catch (error) {
        console.log(`✗ Error:`, error.message);
    }
    console.log();

    // Test 5: Simultaneous enroll and disenroll
    console.log('Test 5: Simultaneous Enroll and Disenroll');
    console.log('-'.repeat(40));
    try {
        const mixedData = {
            studentId: studentId,
            courseEnrolled: ['CS102'],
            courseDisEnrolled: ['CS101']
        };

        const mixedResponse = await makeRequest(
            {
                hostname: 'localhost',
                port: 3000,
                path: '/courses/enroll',
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${studentToken}`
                }
            },
            mixedData
        );

        console.log(`Status: ${mixedResponse.statusCode}`);
        console.log(`Request:`, JSON.stringify(mixedData, null, 2));
        if (mixedResponse.statusCode === 200) {
            console.log(`✓ Mixed operation successful`);
            console.log(`Response:`, mixedResponse.body);
        } else {
            console.log(`✗ Mixed operation failed`);
            console.log(`Response:`, mixedResponse.body);
        }
    } catch (error) {
        console.log(`✗ Error:`, error.message);
    }
    console.log();

    // Test 6: Test with invalid student ID
    console.log('Test 6: Test with Non-existent Student ID');
    console.log('-'.repeat(40));
    try {
        const invalidData = {
            studentId: 99999,
            courseEnrolled: ['CS101'],
            courseDisEnrolled: []
        };

        const invalidResponse = await makeRequest(
            {
                hostname: 'localhost',
                port: 3000,
                path: '/courses/enroll',
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${studentToken}`
                }
            },
            invalidData
        );

        console.log(`Status: ${invalidResponse.statusCode}`);
        console.log(`Request:`, JSON.stringify(invalidData, null, 2));
        if (invalidResponse.statusCode === 404) {
            console.log(`✓ Correctly rejected invalid student ID`);
            console.log(`Response:`, invalidResponse.body);
        } else {
            console.log(`✗ Should have rejected invalid student ID`);
            console.log(`Response:`, invalidResponse.body);
        }
    } catch (error) {
        console.log(`✗ Error:`, error.message);
    }
    console.log();

    // Test 7: Test without authentication
    console.log('Test 7: Test Without Authentication');
    console.log('-'.repeat(40));
    try {
        const unauthData = {
            studentId: studentId,
            courseEnrolled: ['CS101'],
            courseDisEnrolled: []
        };

        const unauthResponse = await makeRequest(
            {
                hostname: 'localhost',
                port: 3000,
                path: '/courses/enroll',
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                }
            },
            unauthData
        );

        console.log(`Status: ${unauthResponse.statusCode}`);
        if (unauthResponse.statusCode === 401 || unauthResponse.statusCode === 403) {
            console.log(`✓ Correctly rejected unauthenticated request`);
        } else {
            console.log(`✗ Should have rejected unauthenticated request`);
            console.log(`Response:`, unauthResponse.body);
        }
    } catch (error) {
        console.log(`✗ Error:`, error.message);
    }
    console.log();

    console.log('='.repeat(60));
    console.log('TESTS COMPLETED');
    console.log('='.repeat(60));
}

runTests().catch(console.error);
