import * as dotenv from 'dotenv';
dotenv.config({ path: __dirname + '/../.env' });

export const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com/';
