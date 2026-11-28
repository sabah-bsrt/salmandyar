
import { useState } from "react";
import { ChevronDown, ChevronUp, Menu, House, Wallet, Palette, BookOpen, Ellipsis } from "lucide-react";
import BottomNav from "../components/BottomNav";
import SideMenu from "../components/SideMenu";

import "./FAQ.css";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const questions = [
    {
      question: "What is Salmandyar?",
      answer:
        "Salmandyar is a platform designed to help older adults organize their daily activities, manage duties, and access useful information."
    },
    {
      question: "How can I view my daily duties?",
      answer:
        "Go to the Duties section or select one of the categories on the Home page to explore available activities."
    },
    {
      question: "How can I mark a duty as completed?",
      answer:
        "Open the duty you want to complete and use the completion option. Completed duties can be reviewed in the Done Duties section."
    },
    {
      question: "Can I save my favourite duties?",
      answer:
        "Yes. You can add duties to your Favourites list to find and access them more easily."
    },
    {
      question: "How can I update my personal information?",
      answer:
        "Open your Profile page, select Edit Profile, update the information you want to change, and save your changes."
    },
    {
      question: "What should I do if I forget my password?",
      answer:
        "Use the Forgot Password option on the Login page to start the password recovery process."
    },
    {
      question: "Can I use Salmandyar on my phone and computer?",
      answer:
        "Salmandyar is being developed as a responsive web application that can be used on different screen sizes."
    },
    {
      question: "How can I get help?",
      answer:
        "You can review these Frequently Asked Questions for basic guidance. Additional support options may be added in future versions."
    }
  ];

  function toggleQuestion(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <div className="faq-page">
      <header className="faq-header">
        <h1 className="brand-name">Salmandyar</h1>
        <button
          type="button"
          className="menu-button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu />
        </button>
      </header>

      <main className="faq-content">
        <h2>Frequently Asked Questions</h2>
        
        {questions.map((item, index) => (
          <div className="faq-item" key={index}>
            <button
              type="button"
              className="faq-question"
              onClick={() => toggleQuestion(index)}
              aria-expanded={openIndex === index}
            >
              <span>{item.question}</span>

              {openIndex === index ? (
                <ChevronUp />
              ) : (
                <ChevronDown />
              )}
            </button>

            {openIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </main>

      <BottomNav />
     
      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </div>
  );
}

export default FAQ;
