# FOMO Guard Design

## Goal

FOMO Guard is a serverless self-check app for investors. It does not recommend stocks, prices, trades, or automated decisions. It helps users pause before trading, compare their current emotion with their original strategy, and save records for later review.

## Explicit Non-Goals

- No real-time stock price integration
- No automatic buy or sell recommendation
- No login
- No payment
- No community
- No stock recommendation
- No AI automatic judgment
- No server storage

## Storage

Records are stored only in the browser with localStorage. Data does not sync across devices.

## Screens

1. Home
2. Buy Check
3. Sell Check
4. FOMO Check
5. Split Buy Calculator
6. Records and Review

## Home

The first screen uses a calm glassmorphism dashboard:

> 좋은 종목보다 중요한 건,  
> 나쁜 상태에서 버튼을 누르지 않는 것.

The main dashboard shows four glass cards:

- 매수 전 체크
- 매도 전 체크
- 포모 진단
- 분할매수 계산기

Records are accessible through a secondary navigation button so the home remains focused.

## Shared Flow

Each check screen follows the same pattern:

1. Input
2. Checklist answers
3. Risk signal detection
4. Judgment result
5. Explanation
6. Save record
7. Later pattern review

## Result Screen

The result screen is the most important part of the app. It must avoid investment advice language. It should explain whether the user's current reason conflicts with their stated plan.

Each result includes:

- Judgment label
- Reason explanation
- Detected risk signals
- Alternatives
- Save record button

Example sell-check outcome:

- Judgment: 전량 매도 주의
- Reason: The user bought with a medium-term thesis, but the current sell reason is fear from short-term decline. If the original thesis is not broken and the stop-loss standard has not been reached, full exit may not match the stated strategy.
- Alternatives:
  1. Reduce 30-50% instead of selling all
  2. Wait until the existing stop-loss standard
  3. Re-check whether the original thesis is broken

## Responsive Design

The app must work on desktop and mobile:

- Desktop: two-column bento grid where appropriate
- Mobile: single-column cards and vertical forms
- Inputs and buttons must be large enough for touch
- Text must not overlap or overflow on small screens

## Visual Direction

- Modern glassmorphism interface
- Floating cards
- Soft shadows
- Rounded 2xl corners
- Subtle gradient background
- Calm, premium, decision-supportive mood
- Not an aggressive trading app
