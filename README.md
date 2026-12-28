# Vishwam

An early React Native interface prototype, built with Expo. It has a welcome screen, job-category selection and an age-group dropdown. This repository records the work in progress.

## What is here

- Welcome screen with a reusable button component
- Job and age selectors using React state
- Routes set up with Expo Router
- Sample categories for jobs, income and age in `assets/data.json`

## Current limits

This is a UI prototype, not a finished service. Verification only logs a message, the profile and settings screens are placeholders, and the age screen has an unfinished Next action. There is no backend or saved user-profile flow in this version.

## Run locally

```sh
npm install
npm start
```

The project uses Expo 47 and React Native 0.70.5. Those are the original dependencies; compatibility with current Expo Go has not been verified.

## Main files

- `app/index.js`: welcome screen
- `app/jobentry.js`: job selector
- `app/age.js`: age selector
- `components/Button.js`: shared button

Built using React Native, Expo, Expo Router and React Native Dropdown Picker.
