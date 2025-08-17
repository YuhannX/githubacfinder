let searchBtn = document.querySelector("#search-btn");
let usernameInp = document.querySelector("#username-input");
let card = document.querySelector("#user-card");

function getProfileData(username) {
  return fetch(`https://api.github.com/users/${username}`).then((raw) => {
    if (!raw.ok) throw new Error("User not found.");
    return raw.json();
  });
}

function getRepos(username) {
  return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((raw) => {
    if (!raw.ok) throw new Error("Failed to fetch repos...");
    return raw.json();
  });
}

function decorateProfileData(details){
    console.log(details);
    
    let data = `<div class="flex items-center gap-6">
                <!-- Avatar -->
                <img id="avatar" src="${details.avatar_url}" alt="User Avatar"
                    class="w-28 h-28 rounded-full shadow-md border-4 border-blue-100">

                <div>
                    <h2 id="name" class="text-2xl font-bold text-gray-900">${details.name}</h2>
                    <p id="login" class="text-gray-600">@${details.login}</p>
                    <p id="bio" class="text-gray-700 mt-2">
                        ${details.bio ? details.bio : "Sorry there is no bio.."}
                    </p>
                    <a id="profile-link" href="https://github.com/octocat" target="_blank"
                        class="text-blue-600 hover:underline text-sm mt-2 inline-block">
                        View Profile →
                    </a>
                </div>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-3 gap-4 mt-8 text-center">
                <div class="bg-blue-50 p-4 rounded-xl shadow-sm">
                    <p id="repos" class="text-lg font-semibold text-gray-900">${details.public_repos}</p>
                    <p class="text-gray-500 text-sm">Repositories</p>
                </div>
                <div class="bg-blue-50 p-4 rounded-xl shadow-sm">
                    <p id="followers" class="text-lg font-semibold text-gray-900">${details.followers}</p>
                    <p class="text-gray-500 text-sm">Followers</p>
                </div>
                <div class="bg-blue-50 p-4 rounded-xl shadow-sm">
                    <p id="following" class="text-lg font-semibold text-gray-900">${details.following}</p>
                    <p class="text-gray-500 text-sm">Following</p>
                </div>
            </div>

            <!-- Extra Info -->
            <div class="mt-8 space-y-2 text-gray-700 text-sm">
                <p><span class="font-semibold">Location:</span> ${details.location}</p>
                <p><span class="font-semibold">Company:</span> ${details.company ? details.company : "N/A"}</p>
                <p><span class="font-semibold">Blog:</span> <a href="#" target="_blank"
                        class="text-blue-600 hover:underline">${details.blog}</a></p>
                // <p><span class="font-semibold">Joined:</span> Jan 25, 2011</p>
            </div>`

     
     
    card.innerHTML = data;        
}


  
  
  searchBtn.addEventListener("click", () => {
    let username = usernameInp.value.trim();
    if(username.length > 0){
        getProfileData(username).then((data) => {
            decorateProfileData(data);
            
        })
    }else {
        alert();
    }
  });

