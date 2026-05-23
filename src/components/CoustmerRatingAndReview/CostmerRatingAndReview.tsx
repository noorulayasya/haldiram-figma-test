import Heading from "../Heading/Heading";
import Rating from "../RatingAndReview/RatingReview";
import RatingProgressBar from "../RatingProgressBar/RatingProgressBar";
import { Rating_Progreessbar_Data } from "@/data/constants";

const CostmerRatingAndReview = () => {
  return (
    <>
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        {/* Heading */}
        <Heading level={2} className="text-default leading-[1.12] font-medium">
          Customer Reviews
        </Heading>

        <Rating
          starSize="w-[21px] h-[21px]"
          stars={5}
          reviewText="121 Reviews"
          className="grid items-center justify-center gap-2.5"
          reviewClassName="text-[#751E00] font-medium text-[16px] tracking-[0.08em] text-[16px]l"
        />

        {/* Rating progress bar */}
        <div className="w-full">
          <RatingProgressBar
            totalReviews={260}
            ratings={Rating_Progreessbar_Data}
          />
        </div>

        {/* Write review button */}
        <button className="bg-default flex hidden h-10.5 w-41.25 cursor-pointer items-center justify-center rounded-lg text-white">
          WRITE A REVIEW
        </button>
      </div>
      <div></div>
    </>
  );
};

export default CostmerRatingAndReview;
