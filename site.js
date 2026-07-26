(function () {
  const config = window.ASTERRA_BETA_CONFIG;
  if (!config) return;

  document.querySelectorAll("[data-developer-name]").forEach((node) => {
    node.textContent = config.developerName;
  });
  document.querySelectorAll("[data-support-email]").forEach((node) => {
    node.textContent = config.supportEmail;
    node.href = `mailto:${config.supportEmail}`;
  });
  document.querySelectorAll("[data-account-deletion-url]").forEach((node) => {
    node.href = config.accountDeletionUrl;
  });
  document.querySelectorAll("[data-deletion-email]").forEach((node) => {
    node.href = `mailto:${config.supportEmail}?subject=${encodeURIComponent("Asterra account deletion request")}`;
  });
})();
