//---  menu navbar with  hamberger  ---//
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {
  menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });
}

//------- Services sec & services page ---------//
const coursesGrid = document.getElementById("courses-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

const displayCourses = (list) => {
  if (!coursesGrid) return;

  coursesGrid.innerHTML = list
    .map(
      (course) => `
        <div class="serv-card">
          <div class="icon"><i class="fa-solid ${course.icon}"></i></div>
          <h3 class="common-sec-title">${course.title}</h3>
          <p>${course.description}</p>
          <a href="course-details.html?id=${course.id}" class="details-btn btn">View Details</a>
        </div>
      `,
    )
    .join("");
};

if (coursesGrid) {
  displayCourses(coursesData);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.getAttribute("data-category");
      const filtered =
        category === "all"
          ? coursesData
          : coursesData.filter((course) => course.category === category);

      displayCourses(filtered);
    });
  });
}

//--------- Service Details Page  ---------//

const courseDetailsBox = document.getElementById("courseDetailsBox");

if (courseDetailsBox) {
  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");
  const courseId = idParam !== null ? Number(idParam) : 0;
  const course =
    coursesData.find((item) => item.id === courseId) || coursesData[0];

  const topicsHTML = course.topics.map((topic) => `<li>${topic}</li>`).join("");

  courseDetailsBox.innerHTML = `
    <h2 class="common-sec-heading">${course.title}</h2>
    <div class="details-badges">
      <span><i class="fa-regular fa-clock"></i> Duration: ${course.duration}</span>
      <span><i class="fa-solid fa-tag"></i> Fee: ${course.fee}</span>
    </div>
    <p>${course.description}</p>
    <h3 class="common-sec-title">What You Will Learn:</h3>
    <ul class="syllabus-list">${topicsHTML}</ul>
    <a href="contact.html" class="btn enroll-btn">Enroll Now</a>
  `;
}

//-------------- Blogs Page -----------//
const blogsGrid = document.getElementById("blogs-grid");

function displayBlogs(list) {
  if (!blogsGrid) return;

  blogsGrid.innerHTML = list
    .map(function (blog) {
      return `
        <div class="blog-card">
          <figure>
            <img src="${blog.image}" alt="${blog.title}" />
          </figure>
          <div class="blog-content">
            <div class="blog-date">
              <p><i class="fa-solid fa-calendar"></i> ${blog.date}</p>
              <p><i class="fa-solid fa-arrow-right"></i></p>
            </div>
            <h3 class="common-sec-title">${blog.title}</h3>
            <p>${blog.description}</p>
            <a href="blog-details.html" class="details-btn btn">Read More</a>
          </div>
        </div>
      `;
    })
    .join("");
}

if (blogsGrid) {
  displayBlogs(blogsData);
}

//------- contact form (contact Page) ------//
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (username === "" || email === "" || subject === "" || message === "") {
      formMessage.style.color = "red";
      formMessage.textContent = "Please fill in all fields.";
      return;
    }

    formMessage.style.color = "green";
    formMessage.textContent =
      "Thank you " + username + "! Your message has been sent.";
    contactForm.reset();
  });
}
