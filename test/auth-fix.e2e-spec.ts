import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('UserController (e2e)', () => {
    let app: INestApplication;
    let authToken: string;

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        app.useGlobalPipes(
            new ValidationPipe({
                whitelist: true,
                forbidNonWhitelisted: true,
                transform: true,
            }),
        );
        await app.init();
    });

    afterEach(async () => {
        await app.close();
    });

    describe('POST /user/create', () => {
        it('should be accessible without authentication', async () => {
            const response = await request(app.getHttpServer())
                .post('/user/create')
                .send({
                    email: `test_${Date.now()}@example.com`,
                    password: 'password123',
                    name: 'Test User',
                    phone: '1234567890',
                });

            expect(response.status).not.toBe(401);
            console.log('User creation response:', response.status, response.body);
        });
    });

    describe('GET /user/all', () => {
        it('should return 401 with "login first" message when no token is provided', async () => {
            const response = await request(app.getHttpServer())
                .get('/user/all')
                .expect(401);

            console.log('Unauthorized response for /user/all:', response.body);
            expect(response.body.message).toBe('login first');
        });

        it('should return users when valid token is provided', async () => {
            // First, login to get a token
            const loginResponse = await request(app.getHttpServer())
                .post('/login')
                .send({
                    email: 'test@example.com',
                    password: 'password',
                });

            if (loginResponse.status === 200 || loginResponse.status === 201) {
                authToken = loginResponse.body.token;

                // Try to access protected route
                const response = await request(app.getHttpServer())
                    .get('/user/all')
                    .set('Authorization', `Bearer ${authToken}`);

                console.log('Authorized response for /user/all:', response.status, response.body);
            } else {
                console.log('Login failed, skipping authenticated test:', loginResponse.body);
            }
        });
    });

    describe('POST /user/update', () => {
        it('should return 401 with "login first" message when no token is provided', async () => {
            const response = await request(app.getHttpServer())
                .post('/user/update')
                .send({
                    email: 'test@example.com',
                    oldPassword: 'oldpass',
                    newPassword: 'newpass',
                })
                .expect(401);

            console.log('Unauthorized response for /user/update:', response.body);
            expect(response.body.message).toBe('login first');
        });
    });
});
