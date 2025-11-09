package com.ruoyi.course.service.impl;

import com.alibaba.fastjson2.JSON;
import com.alibaba.fastjson2.JSONException;
import com.alibaba.fastjson2.JSONObject;
import com.alibaba.fastjson2.JSONArray;
import com.ruoyi.course.service.GenericQaService;
import okhttp3.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
public class GenericQaServiceImpl implements GenericQaService {

    private final OkHttpClient client;
    private final String apiUrl;
    private final String apiKey;

    public GenericQaServiceImpl(
            @Value("${gpt.api.url}") String apiUrl,
            @Value("${gpt.api.key}") String apiKey) {
        this.apiUrl = apiUrl;
        this.apiKey = apiKey;
        this.client = new OkHttpClient();
    }

    @Override
    public String askQuestion(String question) {
        String jsonBody = String.format(
                "{\"model\": \"gpt-3.5-turbo\"," +
                        "\"messages\": [{\"role\":\"user\",\"content\":\"%s\"}]," +
                        "\"temperature\": 0.7}", question);

        // 打印请求体，检查格式
        System.out.println("Request Body: " + jsonBody);

        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, jsonBody);

        // 构建 HTTP POST 请求
        Request request = new Request.Builder()
                .url(apiUrl)
                .post(body)
                .addHeader("Content-Type", "application/json")
                .addHeader("Authorization", "Bearer " + apiKey)
                .build();

        try (Response response = client.newCall(request).execute()) {
            if (!response.isSuccessful()) {
                throw new IOException("Unexpected code " + response.code());
            }

            String responseBody = response.body().string();
            return extractAnswer(responseBody);
        } catch (IOException | JSONException e) {
            e.printStackTrace();
            return null;
        }
    }


    private String extractAnswer(String jsonResponse) throws JSONException {
        // 打印完整的响应内容
        System.out.println("API Response: " + jsonResponse);
        JSONObject responseJson = JSON.parseObject(jsonResponse);

        if (responseJson.containsKey("choices") && responseJson.getJSONArray("choices").size() > 0) {
            JSONObject firstChoice = responseJson.getJSONArray("choices").getJSONObject(0);
            if (firstChoice.containsKey("message") && firstChoice.getJSONObject("message").containsKey("content")) {
                return firstChoice.getJSONObject("message").getString("content").trim();
            }
        }
        throw new JSONException("错了");
    }
}