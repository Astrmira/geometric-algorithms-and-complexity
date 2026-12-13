module

public import EpsNetsAnalysis.TwoB.Nonlinear
public import EpsNetsAnalysis.TwoB.Copies

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {lo hi ε : ℝ}

theorem fit_scale {a b : ℝ} (ha : 0 < a) (hb : 0 < b) :
    ∃ k : ℕ, 0 < k ∧ b < a*k ∧ a*k ≤ b+a := by
  have ex : ∃ k : ℕ, b < a*k := by
    obtain ⟨k,h⟩ := exists_nat_gt (b/a)
    exact ⟨k,by simpa [mul_comm] using (div_lt_iff₀ ha).mp h⟩
  have q : b < a * (Nat.find ex : ℝ) := Nat.find_spec ex
  have p : 0 < Nat.find ex := by
    by_contra! h
    rw [show Nat.find ex = 0 by omega] at q
    simp at q
    linarith
  have v := Nat.find_min ex (show Nat.find ex - 1 < Nat.find ex by omega)
  rw [Nat.cast_sub p,Nat.cast_one] at v
  exact ⟨Nat.find ex,p,q,by linarith⟩

/-- 即使指定一个公共内点，每个单点也可以单独切出。 -/
theorem singleton_design (hl : 0 < lo) (hh : lo < hi) (k : ℕ) :
    ∃ (p : Fin k → ℝ × ℝ) (f : Fin k → Bucket lo hi),
      Function.Injective p ∧ Function.Injective f ∧ ∀ i j, inside (f i) (p j) ↔ i = j := by
  let Q (i : Fin k) : ℝ × ℝ := (i.val,0)
  let C (i : Fin k) : CubicPoly := ⟨1-(i.val:ℝ)^2,2*i.val,-1,0⟩
  have g : Function.Injective Q := by
    intro i j e
    apply Fin.ext
    have a : (i.val:ℝ) = j.val := congrArg Prod.fst e
    exact_mod_cast a
  obtain ⟨p,f,inj,t⟩ := table_to_bucket hl hh Q g C
  have eq (i j : Fin k) : inside (f i) (p j) ↔ i = j := by
    rw [t]
    simp only [Q,C,CubicPoly.eval]
    constructor
    · intro m
      have b : (i.val:ℝ)+1 ≤ j.val ∨ i = j ∨ (j.val:ℝ)+1 ≤ i.val := by
        rcases lt_trichotomy i j with u|u|u
        · exact .inl (by exact_mod_cast (show i.val+1 ≤ j.val from u))
        · exact .inr (.inl u)
        · exact .inr (.inr (by exact_mod_cast (show j.val+1 ≤ i.val from u)))
      rcases b with e|e|e
      · nlinarith
      · exact e
      · nlinarith
    · rintro rfl
      nlinarith
  refine ⟨p,f,inj,?_,eq⟩
  intro i j e
  have a := (eq i i).mpr rfl
  rw [e] at a
  exact ((eq j i).mp a).symm

theorem singleton_bucket (hl : 0 < lo) (hh : lo < hi) (k : ℕ) (hk : 0 < k)
    (h : ε*k < 1) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧ P.card = k ∧
      ∀ N, StrongNet (inside (lo:=lo) (hi:=hi)) ε P N → k ≤ N.card := by
  let _ : Nonempty (Fin k) := ⟨⟨0,hk⟩⟩
  obtain ⟨p,f,inj,_,eq⟩ := singleton_design hl hh k
  let P := univ.image p
  have c : P.card = k := by
    unfold P
    rw [card_image_of_injective _ inj,card_univ,Fintype.card_fin]
  refine ⟨P,univ_nonempty.image _,c,?_⟩
  intro N hn
  rw [← c]
  apply card_le_card
  intro z hz
  obtain ⟨i,_,rfl⟩ := mem_image.mp hz
  have e : (P.filter (inside (f i))).Nonempty :=
    ⟨_,mem_filter.mpr ⟨mem_image_of_mem p (mem_univ i),(eq i i).mpr rfl⟩⟩
  have b : (1 : ℝ) ≤ (P.filter (inside (f i))).card := by
    exact_mod_cast (card_pos.mpr e)
  obtain ⟨y,hy,fy⟩ := hn.2 (f i) (by rw [c]; exact h.trans_le b)
  obtain ⟨j,_,rfl⟩ := mem_image.mp (hn.1 hy)
  rw [(eq i j).mp fy]
  exact hy

theorem big_example (hl : 0 < lo) (hh : lo < hi) (hp : 0 < ε)
    {r : ℕ} (hr : 24000 ≤ r) (b : (ack (r+3) 3 : ℝ) < 1/ε) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧
      ∀ N, StrongNet (inside (lo:=lo) (hi:=hi)) ε P N → (r:ℝ) < 800000 * ε * N.card := by
  obtain ⟨n,h,bn,⟨T⟩⟩ := hard_size r hr
  have rp : (0:ℝ) < r := by exact_mod_cast (show 0 < r by omega)
  have np : (0:ℝ) < n := by exact_mod_cast (show 0 < n by omega)
  have a : (8:ℝ)*n ≤ r*(ack (r+3) 3 : ℝ) := by exact_mod_cast bn
  have d : ε*n < r/8 := by
    linarith only [mul_le_mul_of_nonneg_left a hp.le,
      mul_lt_mul_of_pos_left ((lt_div_iff₀ hp).mp b) rp]
  obtain ⟨k,hk,l,u⟩ := fit_scale (mul_pos hp np) (show 0 < (r:ℝ)/8 by positivity)
  obtain ⟨W⟩ := T.copies k hk
  have lim : ε * ((k*n : ℕ) : ℝ) < r/4 := by push_cast; linarith
  obtain ⟨P,ne,_,lower⟩ := W.bucket hl hh hp lim
  refine ⟨P,ne,fun N hn => ?_⟩
  have m : (k:ℝ)*n < 100000*N.card := by exact_mod_cast (lower N hn)
  linarith only [l,mul_lt_mul_of_pos_left m hp]

theorem fit_small (hp : 0 < ε) (hu : ε < 1) :
    ∃ k : ℕ, 0 < k ∧ 1/4 ≤ ε*k ∧ ε*k < 1 := by
  by_cases h : 1/4 ≤ ε
  · exact ⟨1,by decide,by simpa using h,by simpa using hu⟩
  · obtain ⟨k,hk,l,u⟩ := fit_scale hp (show (0:ℝ) < 1/4 by norm_num)
    exact ⟨k,hk,l.le,by linarith⟩

theorem small_example (hl : 0 < lo) (hh : lo < hi) (hp : 0 < ε) (hu : ε < 1) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧
      ∀ N, StrongNet (inside (lo:=lo) (hi:=hi)) ε P N → 1/4 ≤ ε * N.card := by
  obtain ⟨k,hk,l,u⟩ := fit_small hp hu
  obtain ⟨P,ne,_,h⟩ := singleton_bucket hl hh k hk u
  exact ⟨P,ne,fun N hn => l.trans (mul_le_mul_of_nonneg_left
    (by exact_mod_cast (h N hn)) hp.le)⟩

/-- 完整 2b 的定量否定。对每个合法正门槛、每个预先固定的正宽桶成立。
    只用内含原点的真实开椭圆。 -/
theorem inverse_ackermann_lower (hl : 0 < lo) (hh : lo < hi)
    (hp : 0 < ε) (hu : ε < 1) :
    ∃ P : Finset (ℝ × ℝ), P.Nonempty ∧
      ∀ N, StrongNet (inside (lo:=lo) (hi:=hi)) ε P N →
        (invAck (1/ε) : ℝ) < 1600000 * ε * N.card := by
  let d := invAck (1/ε)
  by_cases h : 24005 ≤ d
  · let r := d-5
    have hr : 24000 ≤ r := by unfold r; omega
    have b : r+3+1 < invAck (1/ε) := by change r+3+1 < d; unfold r; omega
    obtain ⟨P,ne,g⟩ := big_example hl hh hp hr (invAck_gt.mp b)
    refine ⟨P,ne,fun N hn => ?_⟩
    have u : (invAck (1/ε) : ℝ) ≤ 2*r := by
      exact_mod_cast (show d ≤ 2*r by unfold r; omega)
    linarith only [u,g N hn]
  · obtain ⟨P,ne,g⟩ := small_example hl hh hp hu
    have u : (invAck (1/ε) : ℝ) ≤ 24004 := by
      exact_mod_cast (show d ≤ 24004 by omega)
    exact ⟨P,ne,fun N hn => by linarith only [u,g N hn]⟩


end
end EpsNets3D.TwoB
