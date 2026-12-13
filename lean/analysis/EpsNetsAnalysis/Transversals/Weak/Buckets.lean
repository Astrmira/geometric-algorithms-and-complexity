module

public import EpsNetsAnalysis.Transversals.Weak.Rescale

@[expose] public section

namespace EpsNets3D.Transversals.Weak
noncomputable section
open scoped Classical
open Finset

open TwoB TwoB.Upper

variable {l h ε : ℝ}

theorem covers_incl {P N T : Finset Pt} {E : Ell}
    (a : covers P N ε E) (h : N ⊆ T) : covers P T ε E := by
  intro c he
  obtain ⟨p,hp,e⟩ := a c he
  exact ⟨p,h hp,e⟩

theorem weak_steps (P : Finset Pt) (ne : P.Nonempty) (ep : 0 < ε) (hl : 0 < l) (j : ℕ) :
    ∃ N : Finset Pt, N.card ≤ 625*(j+1)*⌊1/ε⌋₊ ∧
      ∀ E : Ell, l*E.b ≤ E.a → E.a ≤ 2^(j+1)*l*E.b → covers P N ε E := by
  induction j with
  | zero => simpa using single P ne ep hl
  | succ j ih =>
    obtain ⟨N,hN,h⟩ := ih
    obtain ⟨T,hT,t⟩ := single P ne ep (show 0 < 2^(j+1)*l by positivity)
    refine ⟨N ∪ T,?_,?_⟩
    · exact (card_union_le _ _).trans ((Nat.add_le_add hN hT).trans_eq (by ring))
    intro E a b
    rcases le_total E.a (2^(j+1)*l*E.b) with v|v
    · exact covers_incl (h E a v) subset_union_left
    rw [pow_succ' 2 (j+1),mul_assoc 2] at b
    exact covers_incl (t E v b) subset_union_right

/-- 只限制查询轴比。弱网点无需来自样本。 -/
def net (l h ε : ℝ) (P N : Finset Pt) :=
  ∀ E : Ell, l*E.b < E.a → E.a < h*E.b → covers P N ε E

theorem upper (P : Finset Pt) (ne : P.Nonempty) (ep : 0 < ε) (hl : 0 < l)
    (j : ℕ) (hi : h ≤ 2^(j+1)*l) :
    ∃ N : Finset Pt, net l h ε P N ∧ N.card ≤ 625*(j+1)*⌊1/ε⌋₊ := by
  obtain ⟨N,b,w⟩ := weak_steps P ne ep hl j
  refine ⟨N,fun E a t => w E a.le ?_,b⟩
  exact t.le.trans (mul_le_mul_of_nonneg_right hi E.b_pos.le)

def site (j : ℕ) : Pt := (3*(j:ℝ),0)

theorem site_inj : Function.Injective site := by
  intro i j h
  have eq : 3*(i:ℝ) = 3*(j:ℝ) := congrArg Prod.fst h
  exact Nat.cast_injective (R := ℝ) (by linarith)

def test (t : ℝ) (ht : 0 < t) (i : ℕ) : Ell :=
  ⟨3*i,0,1,1/t,zero_lt_one,by positivity⟩

theorem test_sep {t : ℝ} {ht : 0 < t} {i j : ℕ} {x : Pt}
    (a : hit false (test t ht i) x) (b : hit false (test t ht j) x) : i = j := by
  have gap (k : ℕ) (e : hit false (test t ht k) x) : |x.1-3*k| < (1:ℝ) := by
    change radialSq (test t ht k) x < 1 at e
    simp only [radialSq,test,div_one,sub_zero] at e
    rw [abs_lt]
    constructor <;> nlinarith [sq_nonneg (x.2 / (1/t)),sq_nonneg (x.1-3*k-1),sq_nonneg (x.1-3*k+1)]
  obtain ⟨h1,h2⟩ := abs_lt.mp (gap i a)
  obtain ⟨h3,h4⟩ := abs_lt.mp (gap j b)
  rcases lt_trichotomy i j with u|u|u
  · have z : (i:ℝ) + 1 ≤ j := by exact_mod_cast u
    linarith
  · exact u
  · have z : (j:ℝ) + 1 ≤ i := by exact_mod_cast u
    linarith

theorem lower (hl : 0 < l) (lh : l < h) (ep : 0 < ε) (eu : ε ≤ 1) :
    ∃ P : Finset Pt, P.Nonempty ∧ ∀ N, net l h ε P N → ⌊1/ε⌋₊ ≤ N.card := by
  obtain ⟨t,a,b⟩ := exists_between lh
  have ht := hl.trans a
  let K := ⌊1/ε⌋₊
  let P := (range K).image site
  have kp : 1 ≤ K := Nat.le_floor (by simpa using (one_le_div ep).mpr eu)
  have card : P.card = K := (card_image_of_injective _ site_inj).trans (card_range _)
  refine ⟨P,card_pos.mp (by omega),?_⟩
  intro N n
  have meet (i : ℕ) (hi : i ∈ range K) : ∃ x ∈ N, hit false (test t ht i) x := by
    apply n (test t ht i)
    · change l*(1/t) < 1
      rw [← mul_div_assoc,mul_one,div_lt_one ht]
      exact a
    · change 1 < h*(1/t)
      rw [← mul_div_assoc,mul_one,one_lt_div ht]
      exact b
    have low : 1 ≤ (P.filter (hit false (test t ht i))).card := card_pos.mpr
      ⟨site i,mem_filter.mpr ⟨mem_image_of_mem _ hi,by simp [hit,radialSq,site,test]⟩⟩
    rw [card,mul_comm]
    exact ((le_div_iff₀ ep).mp (Nat.floor_le (one_div_pos.mpr ep).le)).trans
      (by exact_mod_cast low)
  choose! f sub hf using meet
  have inj : Set.InjOn f ↑(range K) := by
    intro i hi j hj e
    exact test_sep (hf i hi) (e.symm ▸ hf j hj)
  simpa only [card_range] using card_le_card_of_injOn f sub inj

end
end EpsNets3D.Transversals.Weak
