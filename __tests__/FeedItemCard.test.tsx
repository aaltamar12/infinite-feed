import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { FeedItemCard } from "../components/FeedItemCard";

const item = {
  id: "post-1",
  author: { name: "Alice", avatarUrl: undefined },
  content: "Hello world!",
  likeCount: 10,
  createdAt: "2025-01-01T00:00:00Z",
};

describe("FeedItemCard", () => {
  it("renders author name and content", () => {
    render(<FeedItemCard item={item} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Hello world!")).toBeInTheDocument();
  });

  it("shows like count", () => {
    render(<FeedItemCard item={item} />);
    expect(screen.getByRole("button")).toHaveTextContent("10");
  });

  it("increments like count on click", async () => {
    const onLike = jest.fn().mockResolvedValue(undefined);
    render(<FeedItemCard item={item} onLike={onLike} />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(screen.getByRole("button")).toHaveTextContent("11"));
    expect(onLike).toHaveBeenCalledWith("post-1");
  });
});
