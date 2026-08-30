const sendRequestBtn = document.getElementById("sendRequestBtn");
const statusText = document.getElementById("status");
const responseMessage = document.getElementById("responseMessage");

sendRequestBtn.addEventListener("click", async () => {

    statusText.textContent = "Sending request...";

    try {

        const response = await fetch("/api/request");

        const data = await response.json();

        statusText.textContent = "Request Successful";

        responseMessage.textContent =
            `${data.message} | Request Number: ${data.requestCount}`;

    } catch (error) {

        statusText.textContent = "Request Failed";

        responseMessage.textContent =
            "Could not connect to the server.";

    }

});