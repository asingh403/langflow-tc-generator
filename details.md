Context
As a Senior Developer create a Testcase generator Chat using langflow chat cdn

Instructions
1) Strictly use the Langflow chat CDN to create a Testcase generator Chat.
<script src="https://cdn.jsdelivr.net/gh/langflow-ai/langflow-embedded-chat@v1.0.8/dist/build/static/js/bundle.min.js"></script>

2) Strictly use HTML+CSS and JavaScript to create the Testcase generator Chat interface.

3) In the Html file give the sample user stories for Banking,finance and Insurance domain in crousal form

4) Position the chat interface in a user firendly manner, ensuring it is easily accessible and visually appealing.

5) Strictly Implement Export options for the generated testcase from the chat window in 
proper excel format

6) Add content Give test case as per example.

7) Chat window should be responsive and should work seamlessly across different devices and screen sizes.

9) Strictlly Enure that toggle option is implemented for Dark and light theme in the UI

10)Below are the details of the Langflow chat to be used in the implementation:
<html>
  <head>
    <script src="https://cdn.jsdelivr.net/gh/langflow-ai/langflow-embedded-chat@v1.0.8/dist/build/static/js/bundle.min.js"></script>
  </head>
  <body>
    <langflow-chat
      host_url="http://localhost:7860"
      flow_id="050f82f5-da50-42a6-bc64-51b0b0dd8fa2"
      api_key="sk-9Z9XycvZ7hVcTJutMkC2srp3dLExg6U18Pzq6aBkaqc"
    ></langflow-chat>
  </body>
</html>


[Output Format]:
Example:
|Id| Test Case Name| Priority|Descriptions|Pre-Requisite|Test Steps|Expected Output|
|01|TC#01_PaymentFromCard| High| Verify if the user have valid and active card s/he should able to make the payment successfully based on the available Account Balance amount| User card should be Active.|user is able to entered the sytem after providing card details and OTP|
