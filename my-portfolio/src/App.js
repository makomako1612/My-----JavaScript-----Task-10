

import './App.css';

function App() {
  return (
    <div className="container">
      <div className="profile-card">
        <img 
          src="/My CupDog.jpg"
          alt="My profile" 
          className="profile-img"
        />

        <h1>გამარჯობა, მე ვარ მარიამი</h1>
        <p className="subtitle">Junior Frontend Developer</p>

        <p className="description">
          მიყვარს ვებ-ტექნოლოგიები, UI/UX დიზაინი და თანამედროვე  
          JavaScript ინსტრუმენტებით მუშაობა.  
          ეს არის ჩემი პირველი React პორტფოლიო გვერდი.
        </p>
      </div>
    </div>
  );
}

export default App;
