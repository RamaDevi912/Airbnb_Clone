import React from 'react';

const ListingSkeletonCard = () => {
  return (
    <div className="listing-card skeleton-card">
      <div className="image-container skeleton-pulse" style={{ aspectRatio: '1.05/1', borderRadius: '12px', backgroundColor: '#eaeaea' }}></div>
      <div className="skeleton-details" style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
        <div className="skeleton-pulse" style={{ width: '60%', height: '14px', borderRadius: '4px', backgroundColor: '#eaeaea' }}></div>
        <div className="skeleton-pulse" style={{ width: '85%', height: '12px', borderRadius: '4px', backgroundColor: '#eaeaea' }}></div>
      </div>
    </div>
  );
};

export const ListingRowSkeleton = () => {
  const dummyArray = Array(5).fill(null);
  return (
    <div className="listing-row-container" style={{ width: '100%' }}>
      <div className="listing-row-header" style={{ marginBottom: '16px' }}>
        <div className="skeleton-pulse" style={{ width: '240px', height: '24px', borderRadius: '4px', backgroundColor: '#eaeaea' }}></div>
      </div>
      <div className="listing-row-scroll-wrapper">
        {dummyArray.map((_, idx) => (
          <ListingSkeletonCard key={idx} />
        ))}
      </div>
    </div>
  );
};

export default ListingSkeletonCard;
