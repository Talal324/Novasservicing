import React from 'react';
import PageHeader from '../components/PageHeader';
import BookMeeting from '../components/BookMeeting';

const BookMeetingPage: React.FC = () => {
  return (
    <>
      <PageHeader 
        title="Book a Meeting" 
        subtitle="Schedule a personalized consultation with our expert team." 
      />
      <BookMeeting />
    </>
  );
};

export default BookMeetingPage;