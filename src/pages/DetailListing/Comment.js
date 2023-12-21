import { BASE_BE_URL } from '../../configs/routes';
import React from 'react';
import { Link } from 'react-router-dom';
import { StarRating } from '../../utils';
import { Duration } from '../../utils';

function Comment(props) {
    const comments = props.listComment;
    return (
        <div className="review-list">
            <ul className="">
                {comments ? (
                    <>
                        {comments.map((item, index) => (
                            <li className="review-box " key={index}>
                                <div className="review-profile">
                                    <div className="review-img">
                                        <img src={BASE_BE_URL + item.user_thumb} className="img-fluid" alt="img" />
                                    </div>
                                </div>
                                <div className="review-details">
                                    <h6>{item.user_name}</h6>
                                    <div className="rating">
                                        <div className="rating-star">
                                            <StarRating rating={Number(item.vote)} />
                                        </div>
                                        <div>
                                            <i className="fa-sharp fa-solid fa-calendar-days" />{' '}
                                            <Duration created_date={item.created_date} />
                                        </div>
                                    </div>
                                    <p>{item.content}</p>
                                    <div className="row">{/* <RoomsProfile /> */}</div>
                                    <div className="reply-box ">
                                        <p>
                                            Was This Review...?{' '}
                                            <Link to="#" className="thumbsup">
                                                <i className="feather-thumbs-up" /> Like{' '}
                                            </Link>
                                            <Link to="#" className="thumbsdown">
                                                <i className="feather-thumbs-down" /> Dislike{' '}
                                            </Link>
                                        </p>
                                        <Link to="#" className="replylink">
                                            <i className="feather-corner-up-left" /> Reply
                                        </Link>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </>
                ) : (
                    <li>Chưa có đánh giá nào!</li>
                )}

                <li className="review-box feedbackbox mb-0">
                    <div className="review-details">
                        <h6>Gửi Feedback giúp chúng tôi cải thiện dịch vụ:</h6>
                    </div>
                    <div className="card-body">
                        <form className="">
                            <div className="form-group">
                                <input type="text" className="form-control" placeholder="Title" />
                            </div>
                            <div className="namefield">
                                <div className="form-group">
                                    <input type="text" className="form-control" placeholder="Name*" required="" />
                                </div>
                                <div className="form-group me-0">
                                    <input type="email" className="form-control" placeholder="Email*" required="" />
                                </div>
                            </div>
                            <div className="form-group">
                                <textarea
                                    rows={4}
                                    className="form-control"
                                    placeholder="Write a Review*"
                                    required=""
                                    defaultValue={''}
                                />
                            </div>
                            <div className="reviewbox-rating">
                                <p>
                                    <span> Rating</span>
                                    <i className="fas fa-star filled" />
                                    <i className="fas fa-star filled" />
                                    <i className="fas fa-star filled" />
                                    <i className="fas fa-star filled" />
                                    <i className="fas fa-star filled" />
                                </p>
                            </div>
                            <div className="submit-section">
                                <button className="btn btn-primary submit-btn" type="submit">
                                    {' '}
                                    Submit Review
                                </button>
                            </div>
                        </form>
                    </div>
                </li>
            </ul>
        </div>
    );
}

export default Comment;
