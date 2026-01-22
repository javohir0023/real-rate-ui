'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { RatingStars } from '@/components/rating-stars'
import { ReviewForm, type ReviewData } from '@/components/review-form'
import { useLanguage } from '@/lib/i18n/language-context'
import { type Place, type Review, getPlaceTypeColor } from '@/lib/mock-data'
import { MapPin, Navigation, Clock, Fuel, Zap, Wrench, Coffee, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PlaceDetailsModalProps {
  place: Place | null
  isOpen: boolean
  onClose: () => void
}

import type { PlaceType } from '@/lib/mock-data'

const typeIcons: Record<PlaceType, typeof Fuel> = {
  fuel_station: Fuel,
  ev_charging: Zap,
  construction_shop: Wrench,
  cafe_restaurant: Coffee,
}

export function PlaceDetailsModal({ place, isOpen, onClose }: PlaceDetailsModalProps) {
  const { t } = useLanguage()
  const [reviews, setReviews] = useState<Review[]>(place?.reviews || [])

  if (!place) return null

  const Icon = typeIcons[place.type]

  const handleReviewSubmit = (reviewData: ReviewData) => {
    const newReview: Review = {
      id: String(reviews.length + 1),
      userId: '1',
      userName: reviewData.authorName,
      userAvatar: '',
      rating: reviewData.rating,
      comment: reviewData.comment,
      date: new Date().toISOString().split('T')[0],
    }
    setReviews([newReview, ...reviews])
  }

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-2xl p-0 gap-0 overflow-hidden max-h-[90vh]">
        {/* Header Image */}
        <div className="relative h-48 w-full">
          <Image
            src={place.image || "/placeholder.svg"}
            alt={place.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">{t('close')}</span>
          </Button>

          {/* Type Badge */}
          <div className="absolute top-4 left-4">
            <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl text-white', getPlaceTypeColor(place.type))}>
              <Icon className="h-5 w-5" />
            </div>
          </div>

          {/* Title Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white mb-1">{place.name}</h2>
                <div className="flex items-center gap-2">
                  <RatingStars rating={place.rating} size="sm" />
                  <span className="text-white/90 text-sm font-medium">{place.rating.toFixed(1)}</span>
                  <span className="text-white/70 text-sm">({place.reviewCount} {t('reviews').toLowerCase()})</span>
                </div>
              </div>
              {place.isOpen !== null && (
                <Badge variant={place.isOpen ? 'default' : 'secondary'} className={place.isOpen ? 'bg-emerald-500 text-white' : ''}>
                  {place.isOpen ? t('open') : t('closed')}
                </Badge>
              )}
            </div>
          </div>
        </div>

        <ScrollArea className="max-h-[calc(90vh-12rem)]">
          <div className="p-6 space-y-6">
            {/* Address & Actions */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm">{place.address}</span>
              </div>
              <Button className="gap-2 shrink-0">
                <Navigation className="h-4 w-4" />
                {t('getDirections')}
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-xl bg-muted">
                <p className="text-2xl font-bold text-foreground">{place.rating.toFixed(1)}</p>
                <p className="text-xs text-muted-foreground">{t('highestRating')}</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-muted">
                <p className="text-2xl font-bold text-foreground">{place.reviewCount}</p>
                <p className="text-xs text-muted-foreground">{t('reviews')}</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-muted">
                <p className="text-2xl font-bold text-foreground">{place.distance}</p>
                <p className="text-xs text-muted-foreground">{t('km')}</p>
              </div>
            </div>

            <Separator />

            {/* Write Review Section */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">{t('writeReview')}</h3>
              <ReviewForm onSubmit={handleReviewSubmit} />
            </div>

            <Separator />

            {/* Reviews List */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {t('reviews')} ({reviews.length})
              </h3>
              
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => {
                    const initials = review.userName
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase()
                      .slice(0, 2)
                    
                    return (
                      <div key={review.id} className="flex gap-3 p-4 rounded-xl bg-muted/50">
                        <Avatar className="h-10 w-10 flex-shrink-0">
                          {review.userAvatar ? (
                            <AvatarImage src={review.userAvatar} alt={review.userName} />
                          ) : null}
                          <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                            {initials}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-medium text-foreground text-sm">{review.userName}</span>
                            <span className="text-xs text-muted-foreground">{review.date}</span>
                          </div>
                          <div className="mb-2">
                            <RatingStars rating={review.rating} size="sm" />
                          </div>
                          {review.comment && (
                            <p className="text-sm text-muted-foreground">{review.comment}</p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>{t('noReviews')}</p>
                  <p className="text-sm">{t('beFirstReview')}</p>
                </div>
              )}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
