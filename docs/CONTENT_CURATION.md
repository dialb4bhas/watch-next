# Content Curation Guidelines

## Overview

WatchNext requires high-quality movie data across 5 Indian languages. This guide is for content curators.

## Target

- **Initial**: 50 movies (development)
- **Phase 1**: 500 movies (MVP launch)
- **Phase 2**: 1,000 movies
- **Phase 3**: 5,000+ movies

## Languages

- Tamil
- Telugu
- Malayalam
- Kannada
- Hindi

## Data Schema

Use the provided CSV template: `data/curation-template.csv`

### Required Fields

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| id | string | Unique ID | mov_001 |
| title | string | Movie title | RRR |
| year | number | Release year | 2022 |
| type | enum | movie or series | movie |
| language | enum | Primary language | telugu |
| genres | string | Comma-separated | Action,Drama |
| tags | string | Vibe tags | Mass Action,Feel-Good |
| posterURL | url | Poster image URL | https://... |
| shortDescription | string | Max 140 chars | A fearless revolutionary... |
| netflix | boolean | Available on Netflix | true |
| prime | boolean | Available on Prime | false |
| hotstar | boolean | Available on Hotstar | false |
| jio | boolean | Available on JioCinema | false |
| aha | boolean | Available on Aha | false |
| zee5 | boolean | Available on Zee5 | false |
| sonyliv | boolean | Available on SonyLiv | false |
| sunnxt | boolean | Available on SunNXT | false |
| imdbId | string | IMDb ID (optional) | tt8178634 |
| tmdbId | string | TMDb ID (optional) | 951491 |

## Vibe Tags

Use these standardized tags:

- **Mass Action** - High-octane action sequences
- **Feel-Good** - Uplifting, positive stories
- **Legal Drama** - Courtroom, justice themes
- **Emotional Family** - Family relationships, emotions
- **Dark Thriller** - Suspense, psychological
- **Slice-of-Life** - Realistic, everyday stories
- **Crime Investigation** - Detective, mystery
- **Romantic Comedy** - Light-hearted romance

## Quality Checklist

Before submitting each movie:

- [ ] Title spelling is accurate
- [ ] Year is correct (release year, not production)
- [ ] Language is primary language (not dubbed)
- [ ] Genres are accurate (max 3)
- [ ] Tags match the vibe (2-3 tags)
- [ ] Poster URL is valid and loads
- [ ] Poster is official (not fan-made)
- [ ] Short description is under 140 characters
- [ ] Short description is unique (no copy/paste from IMDb)
- [ ] OTT flags verified on official platforms or JustWatch
- [ ] At least 1 OTT platform is true

## Poster Guidelines

### Sources

1. **TMDb API** (Recommended)
   - Free, legal
   - High quality
   - Format: `https://image.tmdb.org/t/p/w500/{poster_path}`

2. **IMDb** (Backup)
   - Use official posters only
   - Avoid fan art

### Requirements

- Minimum resolution: 400px width
- Aspect ratio: 2:3 (portrait)
- Format: JPG or PNG
- No watermarks
- Official poster art only

## OTT Verification

### How to Verify

1. **Check official platform** (most reliable)
2. **Use JustWatch.com** (aggregator)
3. **Google search**: "[Movie name] watch online India"

### Important Notes

- OTT availability changes frequently
- Mark as `true` only if currently available
- If unsure, mark as `false`
- We'll implement automated scraping later

## Short Description Guidelines

### Do's

- Keep under 140 characters
- Focus on plot hook
- Use active voice
- Be engaging and concise
- Avoid spoilers

### Don'ts

- Don't copy from IMDb/Wikipedia
- Don't use clichés ("edge of your seat")
- Don't include cast names
- Don't mention awards
- Don't use emojis

### Examples

**Good:**
> "A fearless revolutionary and an officer in the British force decide to join forces and chart out an inspirational path."

**Bad:**
> "RRR is a 2022 Indian Telugu-language epic action drama film directed by S. S. Rajamouli. The film stars N. T. Rama Rao Jr. and Ram Charan."

## Delivery Format

### CSV File

- Use provided template
- UTF-8 encoding
- Comma-separated
- Quote strings with commas
- One movie per row

### Naming Convention

- `movies-batch-{number}.csv`
- Example: `movies-batch-001.csv`

## Delivery Cadence

- **Target**: 200 movies per week
- **Batches**: 50 movies per batch
- **Review time**: 2-3 days per batch
- **Total time**: 5-7 days for 1,000 movies

## Quality Assurance

We will review each batch for:

1. Data accuracy
2. Poster quality
3. Description uniqueness
4. OTT verification
5. Tag consistency

Batches with >10% errors will be returned for correction.

## Payment Terms

- Per movie rate: ₹X (to be discussed)
- Payment on batch approval
- Bonus for zero-error batches

## Tools & Resources

### Recommended Tools

- **JustWatch** - OTT availability
- **TMDb** - Posters and metadata
- **IMDb** - Basic info
- **Google Sheets** - Data entry

### API Access (Optional)

We can provide TMDb API key for automated poster fetching.

## Contact

For questions or clarifications:
- Email: content@watchnext.co.in
- Slack: #content-curation

## Sample Entry

```csv
mov_011,Baahubali 2,2017,movie,telugu,"Action,Drama,Fantasy","Mass Action,Emotional Family",https://image.tmdb.org/t/p/w500/xvYCZ740XvngXK0FNeSNVTJJJ5v.jpg,Amarendra Baahubali fights for the safety of his kingdom and throne from his brother.,false,true,false,false,false,false,false,false,tt4849438,420809
```

---

**Version:** 1.0  
**Last Updated:** 2025-01-15
