import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Base64;
import org.json.JSONArray;
import org.json.JSONObject;

public class GLM4VFlashExample {

    public static void main(String[] args) {
        try {
            // 替换为您的智谱AI API密钥
            String apiKey = "7bbab3b8d8994b608c701457b29b17b4.aNTlUiFj9VqGXU88";

            // 本地图片路径
            String localFilePath = "D:\\javalianxi\\图二.jpg";

            // 将图片转换为base64字符串
            String imageBase64 = imageToBase64(localFilePath);

            // 构建请求体
            JSONObject request = new JSONObject();
            request.put("model", "glm-4-flash");
            request.put("messages", new JSONArray().put(new JSONObject().put("role", "user").put("content", "告诉我你是谁" )));

            // 发送请求
            sendRequest(apiKey, request);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private static String imageToBase64(String filePath) throws IOException {
        File file = new File(filePath);
        FileInputStream fileInputStream = new FileInputStream(file);
        byte[] bytes = new byte[(int) file.length()];
        fileInputStream.read(bytes);
        fileInputStream.close();
        return Base64.getEncoder().encodeToString(bytes);
    }

    private static void sendRequest(String apiKey, JSONObject request) throws Exception {
        // API URL
        URL url = new URL("https://open.bigmodel.cn/api/paas/v4/chat/completions");
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setRequestMethod("POST");
        conn.setDoOutput(true);

        // 设置请求头
        conn.setRequestProperty("Authorization", "Bearer " + apiKey);
        conn.setRequestProperty("Content-Type", "application/json");

        // 写入请求体
        String requestBody = request.toString();
        conn.getOutputStream().write(requestBody.getBytes("UTF-8"));

        // 打印请求体和响应码
        System.out.println("Request Body: " + requestBody);
        System.out.println("Response Code: " + conn.getResponseCode());
        System.out.println("Response Message: " + conn.getResponseMessage());

        // 读取响应
        BufferedReader in = new BufferedReader(new InputStreamReader(conn.getInputStream()));
        String inputLine;
        StringBuilder response = new StringBuilder();
        while ((inputLine = in.readLine()) != null) {
            response.append(inputLine);
        }
        in.close();

        // 打印完整响应内容
        System.out.println("Full Response: " + response.toString());
    }
}