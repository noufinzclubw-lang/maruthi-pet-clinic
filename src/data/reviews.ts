import { ReviewItem } from "@/types";

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Joshini Joseph",
    rating: 5,
    source: "Google",
    relativeTime: "Verified Google Review",
    comment: "Superb service nice staff",
    highlight: true,
  },
  {
    id: "rev-2",
    author: "Jayesh M",
    rating: 5,
    source: "Google",
    relativeTime: "Verified Google Review",
    comment: "The doctor and nurse were professional, caring, and friendly",
    highlight: true,
  },
  {
    id: "rev-3",
    author: "Anandhu Krishnan",
    rating: 5,
    source: "Google",
    relativeTime: "Verified Google Review",
    comment: "Great experience at Maruthi Pet Clinic. The doctors took their time to explain the diagnosis clearly and handled our pet with real compassion. Highly recommended in Kumily.",
    highlight: false,
  },
  {
    id: "rev-4",
    author: "Marykutty Thomas",
    rating: 5,
    source: "Google",
    relativeTime: "Verified Google Review",
    comment: "Clean clinic, reasonable medicines, and doctor Dr. Neema was so gentle with our cat. Very reassuring to have quality veterinary care in this area.",
    highlight: false,
  },
];

export const REVIEW_STATS = {
  googleRating: 5.0,
  googleReviewCount: 12,
  justdialRating: 4.8,
  googleProfileUrl: "https://maps.google.com/?q=Maruthi+Pet+Clinic+Kumily",
  justdialProfileUrl: "https://www.justdial.com/Kumily/Maruthi-Pet-Clinic",
};
