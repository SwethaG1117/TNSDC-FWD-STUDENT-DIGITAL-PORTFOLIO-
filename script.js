Sure! Here's a very easy student portfolio using HTML + JavaScript, designed for beginners.

In this version:

The HTML creates the structure.

The JavaScript is used to display a message when you click a button (basic interaction).

---

✅ Simple Student Portfolio (HTML + JavaScript)

<!DOCTYPE html>

<html>

<head>

    <title>Student Portfolio</title>

    <style>

        body {

            font-family: Arial, sans-serif;

            background-color: #f0f8ff;

            padding: 20px;

        }

        .container {

            background-color: white;

            padding: 20px;

            border-radius: 10px;

            max-width: 600px;

            margin: auto;

            box-shadow: 0 0 10px rgba(0,0,0,0.1);

        }

        h1 {

            color: #0077cc;

        }

        button {

            background-color: #0077cc;

            color: white;

            padding: 10px 20px;

            border: none;

            border-radius: 5px;

            cursor: pointer;

        }

        button:hover {

            background-color: #005fa3;

        }

    </style>

</head>

<body>

<div class="container">

    <h1>My Student Portfolio</h1>

    <h2>Name:</h2>

    <p>Swetha.G</p>

    <h2>Course:</h2>

    <p>B.Sc. Computer Science</p>

    <h2>Skills:</h2>

    <ul>

        <li>HTML</li>

        <li>CSS</li>

        <li>JavaScript</li>

    </ul>

    <h2>Projects:</h2>

    <ul>

        <li>Portfolio Website</li>

        <li>To-Do App</li>

    </ul>

    <h2>Contact:</h2>

    <p>Email: Swetha.G@gmail.com</p>

    <!-- JavaScript interaction -->

    <button onclick="showMessage()">Click to See a Message</button>

    <p id="message" style="color: green; font-weight: bold; margin-top: 10px;"></p>

</div>

<!-- JavaScript code -->

<script>

    function showMessage() {

        document.getElementById("message").innerText = "Thank you for visiting my portfolio!";

    }

</script>

</body>

</html>
