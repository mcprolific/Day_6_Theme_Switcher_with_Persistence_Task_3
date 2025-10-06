
    function setTheme(theme) {
      if (theme === "light") {
        document.body.style.background = "white";
        // document.body.style.color = "black";
      } else if (theme === "dark") {
        document.body.style.background = "black";
        // document.body.style.color = "white";
      } else if (theme === "blue") {
        document.body.style.background = "darkblue";
        // document.body.style.color = "darkblue";
      }

      // Save theme to localStorage
      localStorage.setItem("theme", theme);
    }

    // Load saved theme on page refresh
    window.onload = function() {
      let savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        setTheme(savedTheme);
      } else {
        setTheme("light"); // default theme
      }
    };
