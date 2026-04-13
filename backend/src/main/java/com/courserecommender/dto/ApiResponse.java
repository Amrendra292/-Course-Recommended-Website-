package com.courserecommender.dto;

public class ApiResponse<T> {
    private boolean success;
    private String message;
    private T data;
    private int count;

    public ApiResponse() {}

    public ApiResponse(boolean success, String message, T data, int count) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.count = count;
    }

    public static <T> ApiResponse<T> success(T data, String message, int count) {
        return new ApiResponse<>(true, message, data, count);
    }

    public static <T> ApiResponse<T> error(String message) {
        return new ApiResponse<>(false, message, null, 0);
    }

    public boolean isSuccess()         { return success; }
    public void setSuccess(boolean v)  { this.success = v; }
    public String getMessage()         { return message; }
    public void setMessage(String v)   { this.message = v; }
    public T getData()                 { return data; }
    public void setData(T v)           { this.data = v; }
    public int getCount()              { return count; }
    public void setCount(int v)        { this.count = v; }
}
