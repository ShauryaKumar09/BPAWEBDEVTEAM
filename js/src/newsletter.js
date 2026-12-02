import { $$, isEmail } from "./util.js";

// Newsletter: inline error under the field, inline demo confirmation. Nothing is sent anywhere.
export function initNewsletter() {
  $$(".newsletter-form").forEach((form) => {
    const input = form.querySelector("input[type=email]");
    const err = form.querySelector(".field-error");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!isEmail(input.value)) {
        err.textContent = input.value.trim()
          ? "Enter an email address like name@example.com."
          : "Enter your email address.";
        err.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      const done = document.createElement("p");
      done.className = "form-done";
      done.setAttribute("role", "status");
      done.tabIndex = -1;
      done.textContent = "Thanks, you're on the list. This is a demo site, so your email wasn't saved.";
      form.replaceWith(done);
      done.focus();
    });

    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true" && isEmail(input.value)) {
        input.removeAttribute("aria-invalid");
        err.hidden = true;
      }
    });
  });
}
