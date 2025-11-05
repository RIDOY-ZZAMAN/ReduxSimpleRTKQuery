import React from "react";
import {
  useGetPostByIDQuery,
  useSetPostMutation,
} from "../redux/features/api/baseApi";
import { useForm } from "react-hook-form";

const Posts = () => {
  const { data: post, isLoading } = useGetPostByIDQuery(1);

  const [setPost, { data: PostData }] = useSetPostMutation();
  console.log("The posted data is", PostData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  if (isLoading) {
    return <p>Loading....</p>;
  }

  const onSubmit = (data) => {
    setPost({ title: "This is a title", body: data.post, userId: 555 });
  };

  return (
    <div>
      <h2>{post.title}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* register your input into the hook by invoking the "register" function */}
        <input defaultValue="" {...register("example")} />
        {/* errors will return when field validation fails  */}
        {errors.exampleRequired && <span>This field is required</span>}

        <button type="submit">Post</button>
      </form>
    </div>
  );
};

export default Posts;
