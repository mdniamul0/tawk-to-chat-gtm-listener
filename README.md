# Tawk.to Chat GTM Event Listener

**Free Google Tag Manager listener for tawk.to chat tracking. It fires tawk_chat when a visitor starts a chat, sends the pre-chat or offline form or sends a message, so you can track chat leads in GA4, Google Ads and Meta.**

![Tawk.to Chat GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/tawk-to-chat-gtm-listener/

---

## What it does

The tawk.to widget comes with the tawk.to JavaScript API (`window.Tawk_API`). This listener adds itself to its callbacks (`onChatStarted`, `onPrechatSubmit`, `onOfflineSubmit`, `onChatMaximized`, `onChatMessageVisitor`, `onChatMessageAgent`, `onChatEnded`) without removing yours, and pushes:

```js
{
  event: 'tawk_chat',
  chat_action: 'chat_started',
  is_first_message: false,
  page_path: '/contact/'
}
```

Built-in safety:

- chat_started and prechat_submitted count once per session, chat_opened once per page
- Callbacks your site already set on Tawk_API still run
- One copy only when the tag fires twice
- Never sends name, email, phone or message text

## Install in 6 steps

1. Keep the tawk.to widget code on your site.
2. **GTM → Tags → New → Custom HTML.** Paste [`tawk-to-chat-gtm-listener.html`](tawk-to-chat-gtm-listener.html), trigger **All Pages**.
3. **Triggers → New → Custom Event**, event name `tawk_chat`, condition `chat_action` matches RegEx `^(chat_started|offline_form_submitted)$`.
4. **Variables → New → Data Layer Variable**: `chat_action`, `is_first_message`.
5. Fire your **GA4 event**, **Google Ads conversion** or **Meta Pixel** `Contact` on that trigger.
6. **Preview**, start a test chat, check `chat_started` fires once, then **Publish**.

## Files

| File | What it is |
|---|---|
| `tawk-to-chat-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `tawk-to-chat-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/tawk-to-chat-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/tawk-to-chat-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** adds message counts, agent name and reply time, chat rating, SHA-256 hashed email, phone and name from the pre-chat or offline form, UTM values, every ad click ID, first-party cookies, IP location and a unique `event_id`, ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another tool tracked? Try the free [form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** the tawk.to widget is not on this page, or the visitor uses the pop-out window. Check `window.Tawk_API` in the console.
- **Your own Tawk_API callback stopped:** your site replaces `Tawk_API` after GTM loads. Set your callbacks before the tawk.to embed code.
- **See what tawk.to sends:** `['onChatStarted','onPrechatSubmit'].forEach(n => { const o = Tawk_API[n]; Tawk_API[n] = d => { console.log(n, d); o && o(d); }; });`

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). tawk.to is a trademark of its owner. This project is not made by tawk.to.
