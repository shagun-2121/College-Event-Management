# KIET EventSphere 🎓
### Where Campus Life Meets Beyond

## 1. Project Title and Objective

KIET EventSphere is a modern campus event discovery and registration platform designed to help KIET students explore upcoming college events, discover activities and register for events through a single website.

## 2. Technologies and AWS Services Used

- HTML5
- CSS3
- JavaScript
- Git and GitHub
- Amazon Web Services (AWS)
- Amazon S3 – Static Website Hosting

## 3. Main Features

- Modern and responsive user interface
- Explore upcoming college events
- Search events by name
- Filter events by category
- Register for events using a registration form
- Automatic event selection through Register Now buttons
- Registration data stored using browser Local Storage

## 4. Project Structure

```text
KIET-EventSphere/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## 5. How to Run the Project Locally

1. Download or clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open the `index.html` file using Live Server.
4. Explore events and test the registration functionality.

## 6. Screenshots and Demo

### Homepage
![KIET EventSphere Homepage](homepage.png)

### Events Section – Part 1
![Events Part 1](event-part1.png)

### Events Section – Part 2
![Events Part 2](event-part2.png)

### Registration Section
![Registration Section](registration.png)

### Bucket Policy
![Bucket Policy](Bucket-Policy.png)

### Uploaded Objects
![Uploaded Objects](Uploaded-objects.png)

### Static Website Hosting
![Static Website Hosting](Static-Website-Hosting.png)



## 7. AWS Deployment Details

The project is deployed using Amazon S3 Static Website Hosting.

- **AWS Service:** Amazon S3
- **Bucket Name:** kiet-eventsphere
- **AWS Region:** Asia Pacific (Mumbai) – ap-south-1
- **Hosting Type:** Static Website Hosting

**Live Website:** http://kiet-eventsphere.s3-website.ap-south-1.amazonaws.com

## 8. Deployment Instructions

1. Create an S3 bucket on AWS.
2. Enable Static Website Hosting.
3. Configure public access and bucket policy.
4. Upload `index.html`, `style.css` and `script.js`.
5. Open the S3 website endpoint to access the deployed website.

## 9. Limitations

- Registration details are stored in browser Local Storage.
- There is no backend or cloud database.
- Registration data is not shared between different devices or browsers.

## 10. Future Improvements

- Student login and authentication
- Cloud database integration
- Admin dashboard for event management
- Email confirmation after registration

## Project Status

Successfully developed and deployed using AWS S3 Static Website Hosting.

## Author

Shagun
BTECH - Cyber Security
KIET Deemed to be University

Academic Project – 2026
