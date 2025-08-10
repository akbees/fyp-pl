# fyp-pl
 oum final year project program locale: an event booking system

## Symfony API
### install dependancies:
cd api
Composer install
### create database
php bin/console doctrine:database:create
### migrate database tables
php bin/console doctrine:migrations:migrate 
### launch api
<!-- php -S localhost:8000 api/public/index.php -->

## React app
### Running react app:
cd web
npm install
npm run dev

#### dev code formatting
npm run format

## React Native App
### clean gradle
cd android
gradlew clean
### Run react native app:
cd mobile
npm install
### start server and run on emulator
npx react-native run-android
#### launch server
npm start
### run on android emulator
npm run android

