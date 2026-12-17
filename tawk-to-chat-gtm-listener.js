/* Tawk.to listener by MD Niamul - mdniamul.com */
/* Free basic version for the tawk.to live chat widget. Uses tawk.to's own
   JavaScript API callbacks (Tawk_API.onChatStarted, onPrechatSubmit,
   onOfflineSubmit and more) and pushes one dataLayer event, tawk_chat, with
   chat_action: chat_started (once per session, your lead signal),
   prechat_submitted, offline_form_submitted, chat_opened, visitor_message
   (with is_first_message), agent_message and chat_ended. Callbacks other
   scripts already set on Tawk_API keep working. It never sends the visitor's
   name, email, phone or message text. */
(function () {
  if (window.__mdnTawkListener) return; // tag fired twice: keep one copy
  window.__mdnTawkListener = true;
  window.dataLayer = window.dataLayer || [];

  var EVENT = 'tawk_chat';
  var mem = {};
  function push(action, extra) {
    var d = { event: EVENT, chat_action: action, is_first_message: false, page_path: location.pathname };
    for (var k in extra) if (extra.hasOwnProperty(k)) d[k] = extra[k];
    window.dataLayer.push(d);
  }
  function once(key) { // once per browser session
    try { if (sessionStorage.getItem('mdn_tawk_' + key)) return false; sessionStorage.setItem('mdn_tawk_' + key, '1'); } catch (e) {}
    if (mem[key]) return false;
    mem[key] = 1;
    return true;
  }
  // Add our callback without removing one another script already set
  function hook(name, fn) {
    var api = window.Tawk_API = window.Tawk_API || {};
    var old = api[name];
    api[name] = function () {
      try { fn.apply(null, arguments); } catch (e) {}
      if (typeof old === 'function') return old.apply(this, arguments);
    };
  }

  hook('onChatStarted', function () { if (once('started')) push('chat_started', {}); });
  hook('onPrechatSubmit', function () { if (once('prechat')) push('prechat_submitted', {}); });
  hook('onOfflineSubmit', function () { push('offline_form_submitted', {}); });
  hook('onChatMaximized', function () { if (once('open_' + location.pathname)) push('chat_opened', {}); });
  hook('onChatMessageVisitor', function () { push('visitor_message', { is_first_message: once('first_msg') }); });
  hook('onChatMessageAgent', function () { push('agent_message', {}); });
  hook('onChatEnded', function () { push('chat_ended', {}); });
})();
