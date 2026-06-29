namespace MyApp.BuisnessLogicLayer.Results
{

    public class Result
    {
        public bool Success { get; set; }
        public string Message { get; set; }

        public static Result Ok(string message = "Completed successfully!")
        {
            return new Result { Success = true, Message = message };
        }

        public static Result Fail(string message="Unknown error occured, please try again later")
        {
            return new Result { Success = false, Message = message };
        }
    }


    public class ResultOf<T> : Result
    {
        public T Data { get; set; }

        public static ResultOf<T> Ok(T data, string message = "Completed successfully!")
        {
            return new ResultOf<T> { Success = true, Data = data, Message = message };
        }

        public static ResultOf<T> Fail(string message = "Unknown error occured, please try again later")
        {
            return new ResultOf<T> { Success = false, Data = default, Message = message };
        }
    }
}