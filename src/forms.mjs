import { SITE } from "./site.mjs";

const f = {
  name: '<label>Full name<input name="name" autocomplete="name" required maxlength="120"></label>',
  phone: '<label>Phone<input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>',
  email: '<label>Email<input name="email" type="email" autocomplete="email" required maxlength="160"></label>',
  emailOpt: '<label>Email <span class="opt">(optional)</span><input name="email" type="email" autocomplete="email" maxlength="160"></label>',
};
const sel = (name, label, opts, req = true) =>
  `<label>${label}<select name="${name}"${req ? " required" : ""}><option value="">Choose one</option>${opts.map((o) => `<option>${o}</option>`).join("")}</select></label>`;
const ta = (name, label, ph = "") => `<label class="full">${label} <span class="opt">(optional)</span><textarea name="${name}" rows="3" maxlength="2000" placeholder="${ph}"></textarea></label>`;
const consent = `<label class="check full"><input type="checkbox" name="consent" value="yes" required><span>I agree that Charis may contact me by phone, text, or email about my request. Message and data rates may apply. Reply STOP to opt out.</span></label>`;
const hp = '<label class="hp" aria-hidden="true">Leave blank<input name="company_website" tabindex="-1" autocomplete="off"></label>';

function wrap(type, title, sub, fields, button) {
  return `<form class="lead-form" data-lead-form="${type}" method="POST" action="mailto:charisholdingsllc@gmail.com" enctype="text/plain" novalidate>
  <div class="form-head"><h3>${title}</h3>${sub ? `<p>${sub}</p>` : ""}</div>
  <div class="form-grid">${fields}${hp}</div>
  <button class="btn btn-block" type="submit">${button}</button>
  <p class="form-status" role="status" aria-live="polite"></p>
  <p class="form-fine">Prefer to talk? Call or text <a href="tel:${SITE.phoneHref}">${SITE.phone}</a>.</p>
</form>`;
}

export const sellerForm = () =>
  wrap(
    "seller",
    "Request your cash offer",
    "No fees, no repairs, no obligation. Tell us about the property and we will reach out, usually within one business day.",
    `<label class="full">Property address<input name="address" autocomplete="street-address" required maxlength="200" placeholder="Street address"></label>
     <label>City / ZIP<input name="city" required maxlength="80" placeholder="Dayton 45410"></label>
     ${sel("condition", "Condition", ["Move-in ready", "Needs light updates", "Needs major repairs", "Fire / water damage", "Not sure"])}
     ${sel("timeline", "When do you want to sell?", ["As soon as possible", "Within 30 days", "1 to 3 months", "3+ months", "Just exploring"])}
     ${sel("situation", "Situation", ["Inherited / estate", "Tired landlord", "Behind on payments", "Relocating", "Divorce", "Downsizing", "Repairs too costly", "Other"], false)}
     ${f.name}${f.phone}${f.emailOpt}
     ${ta("notes", "Anything else we should know?", "Occupied or vacant, liens, timing...")}
     ${consent}`,
    "Get my cash offer"
  );

export const guestForm = () =>
  wrap(
    "guest",
    "Check availability",
    "Tell us your dates and we will match you with a furnished home that fits your assignment.",
    `${f.name}${f.phone}${f.email}
     <label>Move-in date<input name="move_in" type="date" required></label>
     ${sel("length", "Length of stay", ["1 month", "2 to 3 months", "3 to 6 months", "6+ months", "Not sure yet"])}
     ${sel("guest_type", "I am a...", ["Travel nurse / healthcare", "Military / defense contractor", "Corporate relocation", "Insurance / displaced family", "Between homes", "Other professional"])}
     ${sel("guests", "Guests", ["1", "2", "3 to 4", "5+"])}
     ${sel("pets", "Pets?", ["No pets", "Dog", "Cat", "Other"], false)}
     <label class="full">Preferred area <span class="opt">(optional)</span><input name="area" maxlength="120" placeholder="Near Miami Valley Hospital, Wright-Patt, Kettering..."></label>
     ${ta("notes", "Notes", "Budget, bedrooms, parking, work hours...")}
     ${consent}`,
    "Send my request"
  );

export const investorForm = () =>
  wrap(
    "investor",
    "Talk with our acquisitions team",
    "Sellers of 2 to 20 unit properties, private lenders, and partners: start a conversation.",
    `${f.name}${f.phone}${f.email}
     ${sel("interest", "I'm interested in", ["Selling a multifamily property", "Private lending", "Joint venture / partnership", "Wholesale or off-market deal to share", "Investor updates"])}
     <label class="full">Property address or market <span class="opt">(optional)</span><input name="address" maxlength="200"></label>
     ${sel("units", "Unit count", ["1", "2 to 4", "5 to 10", "11 to 20", "20+", "Not applicable"], false)}
     ${ta("notes", "Details", "Price, rents, occupancy, loan terms you are looking for...")}
     ${consent}`,
    "Start the conversation"
  );

export const contactForm = () =>
  wrap(
    "contact",
    "Send us a message",
    "",
    `${f.name}${f.phone}${f.email}
     ${sel("topic", "Topic", ["Selling a property", "Furnished rental", "Investing / lending", "Current resident", "Vendor / contractor", "Other"])}
     <label class="full">Message<textarea name="notes" rows="4" maxlength="2000" required></textarea></label>
     ${consent}`,
    "Send message"
  );

export const alertForm = () => `<form class="lead-form inline-form" data-lead-form="deal_alert" method="POST" action="mailto:charisholdingsllc@gmail.com" enctype="text/plain" novalidate>
  <div class="form-grid">
    <label>Name<input name="name" required maxlength="120"></label>
    <label>Email<input name="email" type="email" required maxlength="160"></label>
    <input type="hidden" name="consent" value="yes">${hp}
  </div>
  <button class="btn" type="submit">Join the list</button>
  <p class="form-status" role="status" aria-live="polite"></p>
</form>`;
