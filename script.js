let posts = [];

function addPost() {
    const titleElem = document.getElementById("title");
    const contentElem = document.getElementById("content");
    const title = titleElem.value.trim();
    const content = contentElem.value.trim();

    if (title === "" || content === "") {
        alert("Please fill all fields");
        return;
    }

    const post = {
        id: Date.now(),
        title: title,
        content: content,
    };

    posts.push(post);

    titleElem.value = "";
    contentElem.value = "";

    displayPosts();
}

function displayPosts() {
    const postsDiv = document.getElementById("posts");
    postsDiv.innerHTML = "";

    posts.forEach((post) => {
        // main post div
        let postDiv = document.createElement("div");
        postDiv.className = "post";

        // title
        let titleElement = document.createElement("h3");
        titleElement.textContent = post.title;

        // content
        let contentElement = document.createElement("p");
        contentElement.textContent = post.content;

        // append Everything
        postDiv.appendChild(titleElement);
        postDiv.appendChild(contentElement);

        postsDiv.appendChild(postDiv);
    });
}