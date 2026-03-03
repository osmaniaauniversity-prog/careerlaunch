function showPage(pageId) {
  const sections = document.querySelectorAll("section");
  sections.forEach(section => section.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");
}

function login() {
  const role = document.getElementById("role").value;

  if (role === "admin") {
    showPage("adminDashboard");
  } else {
    showPage("studentDashboard");

    const approved = localStorage.getItem("approvedAccess");

    if (approved === "true") {
      document.getElementById("activeCourseText").innerHTML =
        "✅ Payment Successful. Live Classes Access Granted.";
    } else {
      document.getElementById("activeCourseText").innerHTML =
        "⏳ Waiting for Admin Approval.";
    }
  }
}

function showCourseDetails(course) {
  const detailsBox = document.getElementById("courseDetails");
  let content = "";

  if (course === "fullstack") {
    content = `
      <h3>Full Stack Developer Program</h3>
      <p><strong>Duration:</strong> 3 Months</p>
      <p><strong>Subscription Fee:</strong> ₹9,999</p>
      <br>
      <p><strong>Course Covers:</strong></p>
      <ul>
        <li>HTML, CSS, JavaScript</li>
        <li>React.js Frontend Development</li>
        <li>Node.js & Express Backend</li>
        <li>MongoDB Database</li>
        <li>REST APIs</li>
        <li>Deployment & Hosting</li>
        <li>Real-world Projects</li>
      </ul>
      <button class="primary" onclick="showPayment()">
        Get Subscription
      </button>
    `;
  }

  if (course === "dsa") {
    content = `
      <h3>Advanced DSA & System Design</h3>
      <p><strong>Duration:</strong> 3 Months</p>
      <p><strong>Subscription Fee:</strong> ₹11,999</p>
      <br>
       <p><strong>Course Covers:</strong></p>
      <ul>
        <li>Arrays, Strings, Linked List</li>
        <li>Stacks & Queues</li>
        <li>Trees & Graphs</li>
        <li>Dynamic Programming</li>
        <li>Interview Coding Patterns</li>
        <li>System Design Basics</li>
      </ul>
      <button class="primary" onclick="showPayment()">
        Get Subscription
      </button>
    `;
  }

  if (course === "ai") {
    content = `
      <h3>AI, Cloud & DevOps Track</h3>
      <p><strong>Duration:</strong> 5 Months</p>
      <p><strong>Subscription Fee:</strong> ₹17,999</p>
      <br>
      <p><strong>Course Covers:</strong></p>
      <ul>
        <li>Python for AI</li>
        <li>Machine Learning Basics</li>
        <li>Docker & Kubernetes</li>
        <li>AWS Cloud Deployment</li>
        <li>CI/CD Pipelines</li>
      </ul>
      <button class="primary" onclick="showPayment()">
        Get Subscription
      </button>
    `;
  }

  if (course === "mobile") {
    content = `
      <h3>Mobile App Development</h3>
      <p><strong>Duration:</strong> 3 Months</p>
      <p><strong>Subscription Fee:</strong> ₹9,999</p>
      <br>
       <p><strong>Course Covers:</strong></p>
      <ul>
        <li>Flutter / React Native</li>
        <li>Authentication Systems</li>
        <li>Payment Integration</li>
        <li>Push Notifications</li>
        <li>App Store Deployment</li>
      </ul>
      <button class="primary" onclick="showPayment()">
        Get Subscription
      </button>
    `;
  }

  if (course === "cyber") {
    content = `
      <h3>Cybersecurity & Web3</h3>
      <p><strong>Duration:</strong> 4 Months</p>
      <p><strong>Subscription Fee:</strong> ₹14,999</p>
      <br>
       <p><strong>Course Covers:</strong></p>
      <ul>
        <li>Network Security Basics</li>
        <li>Ethical Hacking</li>
        <li>OWASP Top 10</li>
        <li>Blockchain Fundamentals</li>
        <li>Smart Contracts</li>
      </ul>
      <button class="primary" onclick="showPayment()">
        Get Subscription
      </button>
    `;
  }

  if (course === "data") {
    content = `
      <h3>Data Engineering</h3>
      <p><strong>Duration:</strong> 4 Months</p>
      <p><strong>Subscription Fee:</strong> ₹11,999</p>
      <br>
      <p><strong>Course Covers:</strong></p>
      <ul>
        <li>Advanced SQL</li>
        <li>ETL Pipelines</li>
        <li>Apache Spark</li>
        <li>Data Warehousing</li>
        <li>Real-Time Data Processing</li>
      </ul>
      <button class="primary" onclick="showPayment()">
        Get Subscription
      </button>
    `;
  }

  detailsBox.innerHTML = content;
  detailsBox.classList.remove("hidden");
}

/* ✅ KEEP THESE OUTSIDE */
function showPayment() {
  const detailsBox = document.getElementById("courseDetails");

  detailsBox.innerHTML += `
    <br><br>
    <div>
      <p>Scan and Pay</p>
      <img src="scanner.jpeg" width="200">
      <br><br>
      <button class="primary" onclick="confirmPayment()">
        I Have Paid
      </button>
    </div>
  `;
}

function confirmPayment() {
  const transactionId = prompt("Enter your Transaction ID:");

  if (!transactionId || transactionId.trim() === "") {
    alert("Invalid Transaction ID");
    return;
  }

  const pendingPayments = JSON.parse(localStorage.getItem("pendingPayments")) || [];

  pendingPayments.push({
    transactionId: transactionId,
    status: "pending"
  });

  localStorage.setItem("pendingPayments", JSON.stringify(pendingPayments));

  const detailsBox = document.getElementById("courseDetails");

  detailsBox.innerHTML = `
    <h2>Payment Submitted</h2>
    <p>Your transaction ID: ${transactionId}</p>
    <p>Status: Waiting for Admin Approval</p>
  `;
}

function loadPendingPayments() {
  const adminBox = document.getElementById("adminPayments");
  const pendingPayments = JSON.parse(localStorage.getItem("pendingPayments")) || [];

  if (pendingPayments.length === 0) {
    adminBox.innerHTML = "<p>No Pending Payments</p>";
    return;
  }

  let content = "<h3>Pending Payments</h3>";

  pendingPayments.forEach((payment, index) => {
    if (payment.status === "pending") {
      content += `
        <div style="margin:10px; padding:10px; border:1px solid #ccc;">
          <p>Transaction ID: ${payment.transactionId}</p>
          <button onclick="approvePayment(${index})">
            Approve
          </button>
        </div>
      `;
    }
  });

  adminBox.innerHTML = content;
}

function approvePayment(index) {
  const pendingPayments = JSON.parse(localStorage.getItem("pendingPayments")) || [];

  pendingPayments[index].status = "approved";

  // Save approved access for student
  localStorage.setItem("approvedAccess", "true");

  localStorage.setItem("pendingPayments", JSON.stringify(pendingPayments));

  alert("Payment Approved Successfully");
}