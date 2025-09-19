const apiUrl = "https://jsonplaceholder.typicode.com/users";

window.onload = function(){
    fetchData();
    calendarFun();
    hidePTO();
}


//FETCH DATA
async function fetchData(){
    try {
        const response = await fetch(apiUrl);
    
        //apiUrl error
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
    
        const data = await response.json();
        console.log(data);
        displayData(data);
      } catch (error) {
        console.error('Error:', error);
      }
}

function displayData(data){
    //Loop to get all the employees 
    for(let i = 0; i<10; i++){
    const employee = data[i];
    console.log(employee);
    const employeeDiv = document.querySelectorAll(".Employee");

    const id = employee.id;
    const name = employee.name;
    const username = employee.username;
    const email =employee.email;
    const address = employee.address;
    const phone = employee.phone;
    const website = employee.website;
    const company = employee.company;

    const containerE = employeeDiv[i];
    
    const heading = document.createElement("h1");
    const nameE = document.createElement("h2");
    const content = document.createElement("h3");
    const companyInfo = document.createElement("h3");
    
    heading.innerHTML = "Employee"+ [i+1] + "<br>" + " id:"+ id;
    nameE.innerHTML = name;
    content.innerHTML = "Username: " + username + "<br>"
    + "Email: "+ email + "<br>" + "Address: " + address.street
    + "  " + address.suite + ", " + address.city+ "  " + address.zipcode
    + "<br>" + "Phone: " + phone + "<br>" + "Website: " + website;

    companyInfo.innerHTML = "Company name: " + company.name + "<br>" +
    company.catchPhrase + "<br>" + company.bs;

    containerE.prepend(companyInfo);
    containerE.prepend(content);
    containerE.prepend(nameE);
    containerE.prepend(heading);
    } 
}

//CALENDAR
function calendarFun() {

    let currentDate = new Date();
    let selectedDate = currentDate;
    let selectedStartDate = null;
    let selectedEndDate = null;

    function makeCalendar() {
        const calendarDays = document.getElementById("calendar-days");
        const monthYearHeader = document.getElementById("month-year");

        calendarDays.innerHTML = "";

        //Set the month and year in the header
        const options = { month: 'long', year: 'numeric' };
        monthYearHeader.textContent = currentDate.toLocaleDateString('en-US', options);

        //Number of days in the month
        const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();

        // Loop to fill in the days
        for (let i = 1; i <= lastDay; i++) {
            const dayElement = document.createElement("div");
            dayElement.classList.add("day");
            dayElement.textContent = i;

            // Highlight selected date
            if (currentDate.getFullYear() === selectedDate.getFullYear() && currentDate.getMonth() === selectedDate.getMonth() &&
                i === selectedDate.getDate()) {
                dayElement.classList.add("selected");
            }

            // Highlight today
            if (
                currentDate.getFullYear() === new Date().getFullYear() && currentDate.getMonth() === new Date().getMonth() &&
                i === new Date().getDate()
            ) {
                dayElement.classList.add("today");
            }

            dayElement.addEventListener("click", () => {
                selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
                makeCalendar();
            });

            //Highlight selected date
            if (selectedStartDate && selectedEndDate && currentDate.getFullYear() === selectedStartDate.getFullYear() &&
                currentDate.getMonth() === selectedStartDate.getMonth() &&
                i >= selectedStartDate.getDate() &&
                i <= selectedEndDate.getDate()
                ) {
                dayElement.classList.add("selected");
            }

            dayElement.addEventListener("click", () => {
                if (!selectedStartDate || (selectedStartDate && selectedEndDate)) {
                    // Set the start date if it's not set or if both start and end dates are set
                    selectedStartDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
                    selectedEndDate = null;
                } else if (selectedStartDate && !selectedEndDate) {
                    // Set the end date if the start date is set and end date is not set
                    selectedEndDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
                }
                
                console.log(selectedStartDate); 
                console.log(selectedEndDate);

                makeCalendar();
            });

            calendarDays.appendChild(dayElement);
        }
    }
    
    //Handle previous month click
    const prevMonthButton = document.getElementById("prev-month");
    prevMonthButton.addEventListener("click", prevMonth);

    function prevMonth() {
        currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
        makeCalendar();
    }

    //Handle next month click
    const nextMonthButton = document.getElementById("next-month");
    nextMonthButton.addEventListener("click", nextMonth);
    
    function nextMonth() {
        currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
        makeCalendar();
    }


    //NEW PTO
    // Handle new PTO button click
    const addNewCardButton=document.getElementById("add-new-pto-button");
    addNewCardButton.addEventListener("click", handleNewPtoButtonClick);
    
    //Add a new PTO 
    function handleNewPtoButtonClick()
      {
        const pto = document.querySelectorAll(".pto");
        for(let i=0; i<10; i++){

            // Check if there is a saved content in local storage
            if (localStorage.getItem('pto'+i)) {
                // If there is, set the content of the div
                pto[i].innerHTML = localStorage.getItem('pto'+i);
            }
        }

        let today = new Date();
        let start = selectedStartDate.toLocaleDateString();
        let end = selectedEndDate.toLocaleDateString();
        let month = selectedStartDate.getMonth() + 1;

        console.log("month: "+ month);
        console.log("today: " + today);
        console.log("start: " + start + "  end: " + end);

        //Choose an employee from option list
        const option = document.getElementById("optionsList").value;
        const chosenEmployee = document.getElementById(option);

        const ptoElement = chosenEmployee.querySelector(".pto");

        const pastPTO = ptoElement.querySelector(".past-pto");
        const currPTO = ptoElement.querySelector(".current-pto");
        const upcomingPTO = ptoElement.querySelector(".upcoming-pto");


        // Create pto card
        const newCard=document.createElement("pto-card");

        if(start==end){
            //If it's only one day display that day only
            newCard.innerHTML=`
            <i class="fa fa-times x-icon"></i>
            <h1>${start}</h1>`
        }
        else{
            newCard.innerHTML=`
            <i class="fa fa-times x-icon"></i>
            <h1>${start} - ${end}</h1>`
        }
        

        //select background image
        //winter
        if(month === 12 || month === 1 || month === 2){
            newCard.style.backgroundImage = "url('../images/winter.jpg')";
            newCard.style.width = "600px";
            newCard.style.borderRadius = "15px";
            newCard.style.margin = "10px";
            newCard.style.padding = "10px";
        }
        //spring
        else if(month >= 3 && month <= 5){
            newCard.style.backgroundImage = "url('../images/spring.jpg')";
            newCard.style.width = "600px";
            newCard.style.borderRadius = "15px";
            newCard.style.margin = "10px";
            newCard.style.padding = "10px";
        }
        //summer
        else if(month >= 6 && month <= 8){
            newCard.style.backgroundImage = "url(https://i.pinimg.com/originals/2a/1b/98/2a1b9893511494026b9beeb9e745eaef.jpg)";
            newCard.style.width = "600px";
            newCard.style.borderRadius = "15px";
            newCard.style.margin = "10px";
            newCard.style.padding = "10px";
        }
        //autumn
        else{
            newCard.style.backgroundImage = "url(https://i.pinimg.com/originals/6d/e0/bb/6de0bb82b3b928853ec3ce78f76cd5bc.jpg)";
            newCard.style.width = "600px";
            newCard.style.borderRadius = "15px";
            newCard.style.margin = "10px";
            newCard.style.padding = "10px";
        }

        //Handle x-icon click 
        newCard.querySelector(".x-icon").addEventListener("click",handleXIconClick);

        //add pto by date
        if(selectedStartDate < today && selectedEndDate < today){
            pastPTO.appendChild(newCard);
        }
        else if(selectedStartDate <= today && selectedEndDate >= today){
            currPTO.appendChild(newCard);
        }
        else if(selectedStartDate > today && selectedEndDate > today){
            upcomingPTO.appendChild(newCard);
        }

        for(let i=0; i<10; i++)
            localStorage.setItem('pto'+ i, pto[i].innerHTML);
        hidePTO();
      }

    hidePTO();
    makeCalendar();
};


//DELETE

const pto = document.querySelectorAll(".pto");

for(let i=0; i<10; i++){

   // Check if there is a saved content in local storage
   if (localStorage.getItem('pto'+i)) {
      // If there is, set the content of the div
      pto[i].innerHTML = localStorage.getItem('pto'+i);
   }

}
//DELETE PTO
//By clicking on the X button handleXIconClick function is called
const xIcons=document.querySelectorAll(".x-icon");
for(xIcon of xIcons)
   xIcon.addEventListener("click",handleXIconClick);

function handleXIconClick(e)
{
   const clickedXIcon=e.currentTarget;
   const card=clickedXIcon.parentElement;
   const title=card.textContent;
      
   // //A confirm window is opened
   const userAnswer=confirm("Do you want to delete "+ title + " PTO?");

   //If the user clicks OK, the card is removed.
   if(userAnswer)
       card.remove();

   for(let i=0; i<10; i++)
      localStorage.setItem('pto'+ i, pto[i].innerHTML);
    
      hidePTO();
}


//HIDE EMPTY PTO

function hidePTO(){
    const emptyPastPtos = document.querySelectorAll(".past-pto");
    const emptyFuturePtos = document.querySelectorAll(".upcoming-pto");
    const emptyCurrentPtos = document.querySelectorAll(".current-pto");
    for(let i=0; i<10; i++){
        let emptyPastPto = emptyPastPtos[i];
        let emptyCurrentPto = emptyCurrentPtos[i];
        let emptyFuturePto = emptyFuturePtos[i];

        if (emptyPastPto.querySelectorAll("pto-card").length == 0) {
			emptyPastPto.classList.add("hidden");
		} else {
			emptyPastPto.classList.remove("hidden");
		}

        if (emptyCurrentPto.querySelectorAll("pto-card").length == 0) {
			emptyCurrentPto.classList.add("hidden");
		} else {
			emptyCurrentPto.classList.remove("hidden");
		}

        if (emptyFuturePto.querySelectorAll("pto-card").length == 0) {
			emptyFuturePto.classList.add("hidden");
		} else {
			emptyFuturePto.classList.remove("hidden");
		}
    }
}