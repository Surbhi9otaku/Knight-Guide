
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";


const supabaseUrl = "https://zatqfqedqgfjyunouzoo.supabase.co";
const supabaseKey = "sb_publishable_oKWsgEpOBKI10F7fBHXMtA_tdBw7XgZ";
const supabase = createClient(supabaseUrl, supabaseKey);

/* AUTH */
window.signup = async () => {
  const email = email.value;
  const password = password.value;

  const { error } = await supabase.auth.signUp({ email, password });
  if (error) alert(error.message);
  else alert("Signup successful!");
};

window.login = async () => {
  const email = email.value;
  const password = password.value;

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) alert(error.message);
  else location.href = "explore.html";
};

window.logout = async () => {
  await supabase.auth.signOut();
  location.href = "index.html";
};

/* EXPLORE */
const places = [
  { name: "Taj Mahal", cost: "₹3000", img: "images/taj.jpg" },
  { name: "Jaipur", cost: "₹2500", img: "images/jaipur.jpg" },
  { name: "Varanasi", cost: "₹2000", img: "images/varanasi.jpg" }
];

window.loadDestinations = () => {
  const box = document.getElementById("destinations");
  places.forEach(p => {
    box.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>${p.cost}</p>
        <button onclick="selectPlace('${p.name}','${p.cost}')">
          Plan Trip
        </button>
      </div>
    `;
  });
};

window.selectPlace = (name, cost) => {
  localStorage.setItem("place", name);
  localStorage.setItem("cost", cost);
  location.href = "plan.html";
};

/* PLAN */
window.loadPlan = () => {
  placeName.innerText =
    localStorage.getItem("place") +
    " | Cost " +
    localStorage.getItem("cost");

  services.innerHTML = `
    <li>🏥 Hospital Nearby</li>
    <li>🤝 NGO Support</li>
    <li>🗺️ Route Assistance</li>
  `;
};

window.saveDisability = async () => {
  const user = (await supabase.auth.getUser()).data.user;
  await supabase.from("disability").insert([{
    user_id: user.id,
    disability: disability.value,
    needs: needs.value
  }]);
  alert("Saved!");
};