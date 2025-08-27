
    // Custom Cursor
    let cursorDot = document.getElementById("cursorDot");
    let cursorCircle = document.getElementById("cursorCircle");
    window.addEventListener("mousemove", (e) => {
        let posX = e.clientX;
        let posY = e.clientY;
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        cursorCircle.animate({
            left : `${posX}px`,
            top : `${posY}px`
        }, {duration: 500, fill:"forwards"});
    });

    // Clock
    setInterval(() => {

        // Date
        let time = new Date();
        let dateDom = document.getElementById("date");
        let date = time.getUTCDate();
        let month = time.getUTCMonth()+1;
        let year = time.getUTCFullYear();
        dateDom.innerText = `${date}/${month}/${year}`;
        
        // Day
        let dayDom = document.getElementById("day");
        const daysArray = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        let day = time.getUTCDay();
        dayDom.innerText = daysArray[day];

        // AM:PM
        let am_pm = document.getElementById("am_pm");
        
        
        // Hours
        let hourDom = document.getElementById("hour");
        let hours = time.getHours();
        if(hours == 0){
            hours = 12;
            am_pm.innerText = "AM";
        }else if(hours >= 12){
            am_pm.innerText = "PM";
            if(hours > 12){
                hours= hours-12;
            }
        }
        hours = hours<10?"0"+hours:hours;        
        hourDom.innerText = hours;

        
        
        // Minutes
        let minuteDom = document.getElementById("minute");
        let minutes = time.getMinutes();
        minutes=minutes<10?"0"+minutes:minutes;
        minuteDom.innerText = minutes;

        // Seconds
        let secondDom = document.getElementById("second");
        let seconds = time.getSeconds();
        seconds = seconds<10?"0"+seconds:seconds;
        secondDom.innerText = seconds;

    }, 1000);
