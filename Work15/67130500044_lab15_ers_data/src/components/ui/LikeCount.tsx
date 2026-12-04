/** `1.5k` next to a heart outline, as shown on the event cards. */
const LikeCount = ({ likes }: { likes: number }) => (
  <span className="like-count" title={`${likes.toLocaleString("en-US")} likes`}>
    {likes}
    <span aria-hidden="true">&#9825;</span>
  </span>
);

export default LikeCount;
