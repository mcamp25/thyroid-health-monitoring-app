
# Secure Health Monitoring App

***

## Assignment Details 
**Approach:**
I created the temperature converter app by splitting the code into 7 files: index.html for structure, bootstrap.css for styling specific buttons on the home/password page,userform.js The userform.js file handles user authentication, form management, and profile data operations. pageloader.js handles page initialization, navigation, and user profile display. The table.js file manages all aspects of record data including displaying, creating, updating, and deleting medical records. The graphanimate.js file is responsible for data visualization, specifically creating and rendering interactive graphs of the user's TSH history. and the appcache.manifest file makes sure  the web app can be run without any internet. Together, these components create a secure system for thyroid cancer patients to track, visualize, and manage their medical data entirely on their device, without requiring an internet connection after initial loading.

**Challenges:**
**Navigating multiple files**
it was tricky at first navigating multiple files for this web design. each file was an intricate piece of the puzzle and any little change would often lead to a break in the app. Forcing me to go back and skim through to find logical solutions to these breaks.

**Connecting Javascript Logic to my HTML**
At first my Javascript logic didnt always match my html configuration. so i would have to go back and make sure that every piece of logic made sense together. 

**Graph refusing to initialize**
my graph refused to come up for the longest time. so i needed to reconfigure the code so it would pull from reference ranges and properly visualize the graphs data. 

**Lessons Learned**
**Making sure code is consistent throughout all files**
I learned a hard lesson about the intricacy of file consistency. one little thing wrong could mean the difference between a fully functioning app and it not functioning at all. 
**The importance of data visualization in code**
This project made me appreciate the more visual aspects of website design and the challenges that come with it. Coming up with a functioning visualization of my graph proved challenging. I needed to redo it multiple times finally landing on a nice structure that Retrieves all stored medical records, Extracts TSH values and dates for graphing, gets personalized TSH reference ranges based on user's cancer stage
and handles empty data states gracefully. 

**Learning to take a break and come back to it** 
I learned a valuable lesson about taking a step back and coming back later with a different angle. Trying too hard to find a solution often left me tired and frustrated. So from now on when I am getting too overwhelmed i will take a break and look at it from a different angle.
