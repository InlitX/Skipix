var api = globalThis.browser || globalThis.chrome;

api.runtime.onInstalled.addListener(function() {});

api.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.type === "updateBadge") {
    api.action.getBadgeText({}).then(function(result) {
      var current = parseInt(result) || 0;
      api.action.setBadgeText({ text: String(current + 1) });
      api.action.setBadgeBackgroundColor({ color: "#22c55e" });
    }).catch(function() {});
  }
});
