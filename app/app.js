const form = document.querySelector(".glass-form");
  const emailInput = document.querySelector(".glass-input[type='email']");
  const passwordInput = document.querySelector(".glass-input[type='password']");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const user = {
      email: emailInput.value,
      password: passwordInput.value,
    };

    try {
      const response = await axios.post("https://reqres.in/api/login", user, {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "reqres-free-v1",
        },
      });

      console.log("Server response:", response.data);

    } catch (error) {
      console.error("Something went wrong:", error.response?.data || error);
    }
  });
