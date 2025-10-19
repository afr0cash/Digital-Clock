// Digital Clock App - Day 14
class DigitalClock {
    constructor() {
        this.is24Hour = true;
        this.isDarkTheme = false;
        this.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        
        this.initializeElements();
        this.bindEvents();
        this.startClock();
        this.updateTimezone();
    }
    
    initializeElements() {
        // Time elements
        this.hoursElement = document.getElementById('hours');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
        this.amPmElement = document.getElementById('amPm');
        
        // Date elements
        this.dayNameElement = document.getElementById('dayName');
        this.monthElement = document.getElementById('month');
        this.dayElement = document.getElementById('day');
        this.yearElement = document.getElementById('year');
        
        // Control elements
        this.formatToggle = document.getElementById('formatToggle');
        this.themeToggle = document.getElementById('themeToggle');
        this.timezoneElement = document.getElementById('timezone');
        
        // Body element for theme switching
        this.body = document.body;
    }
    
    bindEvents() {
        // Format toggle (12/24 hour)
        this.formatToggle.addEventListener('click', () => {
            this.toggleTimeFormat();
        });
        
        // Theme toggle (light/dark)
        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Load saved preferences
        this.loadPreferences();
    }
    
    startClock() {
        // Update immediately
        this.updateTime();
        
        // Update every second
        setInterval(() => {
            this.updateTime();
        }, 1000);
    }
    
    updateTime() {
        const now = new Date();
        
        // Get time components
        let hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        
        // Format hours based on 12/24 hour setting
        if (!this.is24Hour) {
            const amPm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours === 0 ? 12 : hours;
            this.amPmElement.textContent = amPm;
            this.amPmElement.style.display = 'inline';
        } else {
            this.amPmElement.style.display = 'none';
        }
        
        // Update time display
        this.hoursElement.textContent = this.padZero(hours);
        this.minutesElement.textContent = this.padZero(minutes);
        this.secondsElement.textContent = this.padZero(seconds);
        
        // Update date
        this.updateDate(now);
    }
    
    updateDate(date) {
        const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        
        this.dayNameElement.textContent = dayNames[date.getDay()];
        this.monthElement.textContent = monthNames[date.getMonth()];
        this.dayElement.textContent = this.padZero(date.getDate());
        this.yearElement.textContent = date.getFullYear();
    }
    
    updateTimezone() {
        this.timezoneElement.textContent = this.timezone;
    }
    
    toggleTimeFormat() {
        this.is24Hour = !this.is24Hour;
        
        // Update button text
        const btnText = this.formatToggle.querySelector('.btn-text');
        btnText.textContent = this.is24Hour ? '24H' : '12H';
        
        // Toggle active state
        this.formatToggle.classList.toggle('active', !this.is24Hour);
        
        // Save preference
        this.savePreferences();
    }
    
    toggleTheme() {
        this.isDarkTheme = !this.isDarkTheme;
        
        // Toggle dark theme class
        this.body.classList.toggle('dark-theme', this.isDarkTheme);
        
        // Update button text
        const btnText = this.themeToggle.querySelector('.btn-text');
        btnText.textContent = this.isDarkTheme ? 'Light' : 'Dark';
        
        // Update button icon
        const btnIcon = this.themeToggle.querySelector('.btn-icon');
        btnIcon.textContent = this.isDarkTheme ? '☀️' : '🌙';
        
        // Toggle active state
        this.themeToggle.classList.toggle('active', this.isDarkTheme);
        
        // Save preference
        this.savePreferences();
    }
    
    padZero(num) {
        return num.toString().padStart(2, '0');
    }
    
    savePreferences() {
        const preferences = {
            is24Hour: this.is24Hour,
            isDarkTheme: this.isDarkTheme
        };
        localStorage.setItem('digitalClockPreferences', JSON.stringify(preferences));
    }
    
    loadPreferences() {
        const saved = localStorage.getItem('digitalClockPreferences');
        if (saved) {
            try {
                const preferences = JSON.parse(saved);
                this.is24Hour = preferences.is24Hour !== undefined ? preferences.is24Hour : true;
                this.isDarkTheme = preferences.isDarkTheme !== undefined ? preferences.isDarkTheme : false;
                
                // Apply saved preferences
                this.body.classList.toggle('dark-theme', this.isDarkTheme);
                
                // Update button states
                const formatBtnText = this.formatToggle.querySelector('.btn-text');
                formatBtnText.textContent = this.is24Hour ? '24H' : '12H';
                this.formatToggle.classList.toggle('active', !this.is24Hour);
                
                const themeBtnText = this.themeToggle.querySelector('.btn-text');
                themeBtnText.textContent = this.isDarkTheme ? 'Light' : 'Dark';
                
                const themeBtnIcon = this.themeToggle.querySelector('.btn-icon');
                themeBtnIcon.textContent = this.isDarkTheme ? '☀️' : '🌙';
                this.themeToggle.classList.toggle('active', this.isDarkTheme);
            } catch (error) {
                console.error('Error loading preferences:', error);
            }
        }
    }
    
    // Utility method to get current time in different formats
    getCurrentTime(format = '24h') {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        
        if (format === '12h') {
            const amPm = hours >= 12 ? 'PM' : 'AM';
            const displayHours = hours % 12 || 12;
            return {
                hours: this.padZero(displayHours),
                minutes: this.padZero(minutes),
                seconds: this.padZero(seconds),
                amPm: amPm
            };
        } else {
            return {
                hours: this.padZero(hours),
                minutes: this.padZero(minutes),
                seconds: this.padZero(seconds),
                amPm: null
            };
        }
    }
    
    // Utility method to get current date
    getCurrentDate() {
        const now = new Date();
        return {
            dayName: now.toLocaleDateString('en-US', { weekday: 'long' }),
            month: now.toLocaleDateString('en-US', { month: 'long' }),
            day: this.padZero(now.getDate()),
            year: now.getFullYear()
        };
    }
}

// Initialize the clock when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new DigitalClock();
});

// Add some fun animations and effects
document.addEventListener('DOMContentLoaded', () => {
    // Add click effect to time digits
    const timeDigits = document.querySelectorAll('.time-digit');
    timeDigits.forEach(digit => {
        digit.addEventListener('click', () => {
            digit.style.transform = 'scale(0.95)';
            setTimeout(() => {
                digit.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Add hover effects to control buttons
    const controlBtns = document.querySelectorAll('.control-btn');
    controlBtns.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0) scale(1)';
        });
    });
});
