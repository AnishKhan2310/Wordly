import React from 'react'

export default function About() {
  return (
    <div>
      <div className="accordion" id="accordionExample">
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
       <strong>About Wordly</strong> 
      </button>
    </h2>
    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        Wordly is your all-in-one text editing companion. Whether you’re writing, editing, or just exploring text formatting, Wordly makes it easy. With a clean and intuitive interface, you can instantly change your text to uppercase or lowercase, copy it, listen to it aloud, and even remove extra spaces—all with a few clicks.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
      <strong>Why Choose Wordly?</strong>  
      </button>
    </h2>
    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
       At Wordly, simplicity meets functionality. It's a tool designed to save your time and boost productivity. No clutter, no distractions—just the features you need to work smarter. Whether you're a student, content creator, or professional, Wordly helps you write better, faster, and clearer.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
         <strong>About Us</strong>
      </button>
    </h2>
    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div className="accordion-body">
        <strong>Hi, I'm Anish Khan</strong>  , a B.Tech student in Computer Science. I built Wordly as part of my React project with the goal of creating something useful and simple for everyday text editing tasks. I wanted to make a tool that’s clean, responsive, and genuinely helpful — whether you're writing notes, coding, or preparing content.
        Thank you for visiting Wordly — I hope it makes your work a little easier!
      </div>
    </div>
  </div>
</div>
    </div>
  )
}
