import { Star } from 'lucide-react-native';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { ToggleRow } from '@/components/settings/SettingRows';
import { Card, SectionLabel } from '@/components/ui';
import { reviewsForProduct, type ProductReview } from '@/data/productReviews';
import type { Product } from '@/store/types';
import { space, type, useThemedStyles } from '@/theme';

type Props = { product: Product };

function useReviewStyles() {
  return useThemedStyles((c) => ({
    wrap: { gap: space.sm },
    card: { paddingHorizontal: 0, paddingVertical: 0, overflow: 'hidden' as const },
    list: { paddingBottom: space.sm },
    divider: { height: 1, backgroundColor: c.line, marginHorizontal: space.lg },
    review: { paddingHorizontal: space.lg, paddingVertical: space.md, gap: space.xs },
    reviewHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: space.sm },
    author: { ...type.bodySemibold, color: c.navy },
    when: { ...type.caption, color: c.slate },
    stars: { ...type.captionMedium, color: c.amber, letterSpacing: 1 },
    body: { ...type.body, color: c.navy },
  }));
}

function ReviewRow({ review }: { review: ProductReview }) {
  const styles = useReviewStyles();
  return (
    <View style={styles.review}>
      <View style={styles.reviewHead}>
        <Text style={styles.author}>{review.author}</Text>
        <Text style={styles.when}>{review.when}</Text>
      </View>
      <Text style={styles.stars}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</Text>
      <Text style={styles.body}>{review.body}</Text>
    </View>
  );
}

export function ProductReviewsSection({ product }: Props) {
  const [showReviews, setShowReviews] = useState(false);
  const reviews = reviewsForProduct(product);
  const styles = useReviewStyles();

  return (
    <View style={styles.wrap}>
      <SectionLabel>Reviews</SectionLabel>
      <Card style={styles.card}>
        <ToggleRow
          icon={Star}
          title="Show reviews"
          subtitle={`${product.rating.toFixed(1)} average · ${reviews.length} demo entries`}
          divider={false}
          value={showReviews}
          onValueChange={setShowReviews}
        />
        {showReviews ? (
          <View style={styles.list}>
            <View style={styles.divider} />
            {reviews.map((review, i) => (
              <View key={`${review.id}-${i}`}>
                {i > 0 ? <View style={styles.divider} /> : null}
                <ReviewRow review={review} />
              </View>
            ))}
          </View>
        ) : null}
      </Card>
    </View>
  );
}