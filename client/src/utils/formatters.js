export const getImageUrl = (img) => {
  if (!img) return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';
  if (img.startsWith('http://') || img.startsWith('https://') || img.startsWith('data:')) {
    return img;
  }
  if (img.startsWith('/')) {
    return img;
  }
  return `/${img}`;
};

export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount || 0);
};
