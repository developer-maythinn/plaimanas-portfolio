const faqData = {
  orders: [
    {
      question: "Where is my order?",
      answer: "Check your email for the tracking number.",
    },
    {
      question: "Can I cancel?",
      answer: "Yes, within 1 hour of purchase.",
    },
  ],
  shipping: [
    {
      question: "DO YOU OFFER INTERNATIONAL SHIPPING?",
      // This text is from your screenshot (looks like it might be placeholder text from the Returns section):
      answer:
        "Items can be returned within 14 days of receipt, provided they are unworn, unwashed, and in original condition with tags attached.",
    },
    {
      question: "HOW LONG DOES DELIVERY TAKE?",
      answer:
        "Standard delivery typically takes 3-5 business days, while international orders arrive within 7-14 days.",
    },
    {
      question: "HOW CAN I TRACK MY ORDER?",
      answer:
        "Once your order is shipped, you will receive a tracking link via email to monitor its status.",
    },
  ],
  returns: [
    {
      question: "WHAT IS YOUR RETURN POLICY?",
      answer:
        "Items can be returned within 14 days of receipt, provided they are unworn and unwashed.",
    },
    {
      question: "CAN I EXCHANGE FOR A DIFFERENT SIZE?",
      answer: "Yes, exchanges are free depending on stock availability.",
    },
    {
      question: "ARE SALE ITEMS REFUNDABLE?",
      answer: "No, sale items are final sale.",
    },
  ],
  sizing: [{ question: "Size Guide?", answer: "Found on every product page." }],
};

const navContainer = document.getElementById("categoryNav");
const listContainer = document.getElementById("faqList");

function renderFAQ(category) {
  const items = faqData[category];
  listContainer.innerHTML = items
    .map(
      (item) => `
            <div class="accordion-item">
                <button class="accordion-trigger" aria-expanded="false">
                    ${item.question}
                    <div class="icon"></div>
                </button>
                <div class="accordion-content">
                    <div class="accordion-inner">
                        <p>${item.answer}</p>
                    </div>
                </div>
            </div>
        `,
    )
    .join("");
}

navContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;

  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.setAttribute("aria-selected", "false"));
  btn.setAttribute("aria-selected", "true");

  renderFAQ(btn.dataset.category);
});

listContainer.addEventListener("click", (e) => {
  const trigger = e.target.closest(".accordion-trigger");
  if (!trigger) return;

  const isExpanded = trigger.getAttribute("aria-expanded") === "true";

  trigger.setAttribute("aria-expanded", !isExpanded);
});

renderFAQ("returns");
