module

public import EpsNetsAnalysis.TangentWidths

@[expose] public section

namespace EpsNets3D.TangentBucket
noncomputable section
open scoped Classical
open Finset

open Alternation

abbrev Pt := ℝ × ℝ
abbrev Test := ℝ × {a : ℝ // valid a}

def horizontal (c a : ℝ) (p : Pt) :=
  c-W a p.2 < p.1 ∧ p.1 < c+W a p.2

def inside (A : Test) := horizontal A.1 A.2.val
def band (lo : Bool) (y : ℝ) := if lo then 0 < y ∧ y ≤ 1/8 else 3/2 ≤ y
def wider (lo : Bool) (a b : ℝ) := if lo then b ≤ a else a ≤ b
def only (lo : Bool) (c a d b : ℝ) (p : Pt) :=
  band lo p.2 ∧ horizontal c a p ∧ ¬ horizontal d b p

variable {a b c d : ℝ} {p q x y z : Pt} {lo : Bool}

theorem width_le (ha : valid a) (hb : valid b) (h : wider lo a b) (hp : band lo p.2) :
    W b p.2 ≤ W a p.2 := by
  cases lo
  · exact high_wide ha hb h hp
  exact low_wide ha hb h (show 0 < p.2 ∧ p.2 ≤ 1/8 from hp).1.le
    (show 0 < p.2 ∧ p.2 ≤ 1/8 from hp).2

theorem narrow_right (ha : valid a) (hb : valid b) (h : wider lo a b) (e : c ≤ d)
    (hq : only lo d b c a q) : c+W a q.2 ≤ q.1 ∧ W a q.2 - W b q.2 < d-c := by
  have le := width_le (p := q) ha hb h hq.1
  obtain ⟨_,⟨l,r⟩,n⟩ := hq
  have h' : c+W a q.2 ≤ q.1 := le_of_not_gt fun he => n ⟨by linarith,he⟩
  exact ⟨h',by linarith⟩

theorem no_low (ha : valid a) (hb : valid b) (h : b ≤ a) (e : c ≤ d)
    (hx : only true d b c a x) (hy : only true c a d b y) (hz : only true d b c a z)
    (l : x.1 ≤ y.1) (r : y.1 ≤ z.1) : False := by
  have h1 := narrow_right ha hb (lo := true) h e hx
  have h2 := narrow_right ha hb (lo := true) h e hz
  simp only [only,band,horizontal,ite_true] at hx hy hz
  have yx : x.2 < y.2 := by
    by_contra! hn
    linarith [low_mono ha hn hx.1.2]
  have e' : d-W b y.2 < y.1 := by linarith [low_mono hb yx.le hy.1.2]
  have e'' : d+W b y.2 ≤ y.1 := le_of_not_gt fun hh => hy.2.2 ⟨e',hh⟩
  have yz : y.2 < z.2 := by
    by_contra! hn
    linarith [low_mono hb hn hy.1.2]
  linarith [low_gap ha hb h hy.1.1 yz.le hz.1.2]

theorem no_high (ha : valid a) (hb : valid b) (h : a ≤ b) (e : c ≤ d)
    (hx : only false d b c a x) (hy : only false c a d b y) (l : x.1 ≤ y.1) : False := by
  have h1 := narrow_right ha hb (lo := false) h e hx
  simp only [only,band,horizontal,ite_false,Bool.false_eq_true] at hx hy
  have yx : y.2 < x.2 := by
    by_contra! hn
    linarith [high_mono ha hx.1 hn]
  have e' : d-W b y.2 < y.1 := by linarith [high_mono hb hy.1 yx.le]
  have e'' : d+W b y.2 ≤ y.1 := le_of_not_gt fun hh => hy.2.2 ⟨e',hh⟩
  linarith [high_gap ha hb h hy.1 yx.le (show 0 < W b x.2 by linarith)]

theorem no_slice_right (ha : valid a) (hb : valid b) (h : wider lo a b) (e : c ≤ d)
    (hx : only lo d b c a x) (hy : only lo c a d b y) (hz : only lo d b c a z)
    (l : x.1 ≤ y.1) (r : y.1 ≤ z.1) : False := by
  cases lo
  · exact no_high ha hb h e hx hy l
  exact no_low ha hb h e hx hy hz l r

def reflect (x : Pt) : Pt := (-x.1,x.2)
theorem reflected (h : only lo c a d b x) : only lo (-c) a (-d) b (reflect x) := by
  obtain ⟨hg,⟨l,r⟩,hn⟩ := h
  refine ⟨hg,⟨?_,?_⟩,?_⟩
  · simp only [reflect]; linarith
  · simp only [reflect]; linarith
  · rintro ⟨p,q⟩
    simp only [reflect] at p q
    exact hn ⟨by linarith,by linarith⟩

theorem no_slice (ha : valid a) (hb : valid b) (h : wider lo a b)
    (hx : only lo d b c a x) (hy : only lo c a d b y) (hz : only lo d b c a z)
    (l : x.1 ≤ y.1) (r : y.1 ≤ z.1) : False := by
  rcases le_total c d with e|e
  · exact no_slice_right ha hb h e hx hy hz l r
  exact no_slice_right ha hb h (neg_le_neg e) (reflected hz) (reflected hy) (reflected hx)
    (neg_le_neg r) (neg_le_neg l)

def endRange (lo : Bool) (A : Test) (p : Pt) := band lo p.2 ∧ inside A p

theorem ends_ordered (lo : Bool) : Ordered (endRange lo) Prod.fst := by
  intro A B x y z w xy yz zw hx nx hy ny hz nz hw nw
  have mk {A B : Test} {p : Pt} (hp : endRange lo A p) (np : ¬endRange lo B p) :
      only lo A.1 A.2.val B.1 B.2.val p := ⟨hp.1,hp.2,fun e => np ⟨hp.1,e⟩⟩
  have cmp : wider lo A.2.val B.2.val ∨ wider lo B.2.val A.2.val := by
    cases lo <;> simp [wider,le_total]
  rcases cmp with e|e
  · exact no_slice A.2.property B.2.property e (mk hy ny) (mk hz nz) (mk hw nw) yz zw
  exact no_slice B.2.property A.2.property e (mk hx nx) (mk hy ny) (mk hz nz) xy yz

end
end EpsNets3D.TangentBucket
