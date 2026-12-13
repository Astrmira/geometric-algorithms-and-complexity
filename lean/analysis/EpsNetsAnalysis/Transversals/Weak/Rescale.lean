module

public import EpsNetsAnalysis.TwoB.Maximum
public import EpsNetsAnalysis.Ellipses

@[expose] public section

namespace EpsNets3D.Transversals.Weak
noncomputable section
open scoped Classical
open Finset

open TwoB TwoB.Upper

variable {l h ε : ℝ}

theorem count_finset (E : Ell) (P : Finset Pt) :
    countPtsIn E P.toList = (P.filter E.contains).card := by
  have cnt (L : List Pt) (hd : L.Nodup) :
      countPtsIn E L = (L.toFinset.filter E.contains).card := by
    induction L with
    | nil => simp [countPtsIn]
    | cons p L ih =>
      obtain ⟨hp,nd⟩ := List.nodup_cons.mp hd
      have ne : p ∉ L.toFinset.filter E.contains := fun v => hp
        (List.mem_toFinset.mp (mem_filter.mp v).1)
      rw [countPtsIn,ih nd,List.toFinset_cons,filter_insert]
      by_cases y : E.contains p <;> simp [y,ne,add_comm]
  simpa using cnt P.toList P.nodup_toList

theorem two_fat_open (P : Finset Pt) (ne : P.Nonempty) (ep : 0 < ε) :
    ∃ N : Finset Pt, N.card ≤ 625 * ⌊1/ε⌋₊ ∧
      ∀ E : Ell, E.isTwoFat → ε * P.card ≤ (P.filter E.contains).card →
        ∃ p ∈ N, E.contains p := by
  let r := ⌈ε*(P.card:ℝ)⌉₊
  have np : (0:ℝ) < P.card := by exact_mod_cast card_pos.mpr ne
  have rp : 0 < r := Nat.ceil_pos.mpr (by positivity)
  obtain ⟨L,hL,hitL⟩ := all_two_fat_real_weak_net P.toList P.nodup_toList r rp
  rw [length_toList] at hL
  have lim : P.card / r ≤ ⌊1/ε⌋₊ := by
    apply Nat.le_floor
    rw [le_div_iff₀ ep]
    apply le_of_mul_le_mul_right _ (show (0:ℝ) < P.card from np)
    have up : ((P.card/r:ℕ):ℝ) * r ≤ (P.card:ℝ) := by exact_mod_cast Nat.div_mul_le_self P.card r
    rw [mul_assoc,one_mul]
    exact (mul_le_mul_of_nonneg_left (Nat.le_ceil _) (Nat.cast_nonneg _)).trans up
  refine ⟨L.toFinset,(List.toFinset_card_le L).trans (hL.trans (Nat.mul_le_mul_left _ lim)),?_⟩
  intro E he h
  obtain ⟨p,hp,e⟩ := hitL E he (by rw [count_finset];exact Nat.ceil_le.mpr h)
  exact ⟨p,List.mem_toFinset.mpr hp,e⟩

/-- 同时在原样本和已构造的弱网上严格化边界，保证弱网点的命中关系也不漂移。 -/
theorem two_fat_mixed (P : Finset Pt) (ne : P.Nonempty) (ep : 0 < ε) :
    ∃ N : Finset Pt, N.card ≤ 625 * ⌊1/ε⌋₊ ∧
      ∀ E : Ell, E.isTwoFat → ∀ c, ε * P.card ≤ (P.filter (hit c E)).card →
        ∃ p ∈ N, hit c E p := by
  obtain ⟨N,hN,h⟩ := two_fat_open P ne ep
  refine ⟨N,hN,?_⟩
  intro E he c heavy
  obtain ⟨u,hu,s⟩ := strict_dilation (Subtype.val : ↥(P ∪ N) → Pt) E c
  let G := dilate E u hu
  have fat : G.isTwoFat := by
    have p := mul_le_mul_of_nonneg_left he.1 hu.le
    have q := mul_le_mul_of_nonneg_left he.2 hu.le
    change u*E.a ≤ 2*(u*E.b) ∧ u*E.b ≤ 2*(u*E.a)
    constructor <;> linarith
  have eq (p) (hp : p ∈ P ∪ N) : hit c E p ↔ G.contains p := by
    obtain ⟨y,n⟩ := s ⟨p,hp⟩
    rw [← radial_lt]
    exact ⟨y,fun v => Classical.byContradiction fun e => v.not_ge (n e).le⟩
  have tr : P.filter (hit c E) = P.filter G.contains :=
    filter_congr fun p hp => eq p (mem_union_left _ hp)
  rw [tr] at heavy
  obtain ⟨p,hp,e⟩ := h G fat heavy
  exact ⟨p,hp,(eq p (mem_union_right _ hp)).mpr e⟩

def covers (P N : Finset Pt) (ε : ℝ) (E : Ell) :=
  ∀ c, ε * P.card ≤ (P.filter (hit c E)).card → ∃ p ∈ N, hit c E p

theorem single (P : Finset Pt) (ne : P.Nonempty) (ep : 0 < ε) (hl : 0 < l) :
    ∃ N : Finset Pt, N.card ≤ 625 * ⌊1/ε⌋₊ ∧
      ∀ E : Ell, l*E.b ≤ E.a → E.a ≤ 2*l*E.b → covers P N ε E := by
  let f : Pt → Pt := fun x => (x.1*l,x.2)
  have inv (x : Pt) : rescale l (f x) = x := by simp [rescale,f,hl.ne']
  have inj : Function.Injective (rescale l) := by
    intro x y h
    have back (p : Pt) : f (rescale l p) = p := by simp [rescale,f,hl.ne']
    rw [← back x,← back y,h]
  obtain ⟨N,hN,h⟩ := two_fat_mixed _ (ne.image (rescale l)) ep
  refine ⟨N.image f,card_image_le.trans hN,?_⟩
  intro E lo hi c heavy
  have fat : (rescaleE l hl E).isTwoFat := by
    change E.a/l ≤ 2*E.b ∧ E.b ≤ 2*(E.a/l)
    have t : E.b ≤ E.a/l := (le_div_iff₀ hl).mpr (by linarith)
    exact ⟨(div_le_iff₀ hl).mpr (by linarith),by linarith [E.b_pos]⟩
  have tr : (P.image (rescale l)).filter (hit c (rescaleE l hl E)) =
      (P.filter (hit c E)).image (rescale l) := by
    rw [filter_image]
    simp only [rescale_hit hl]
  obtain ⟨x,hx,e⟩ := h _ fat c (by
    rw [tr,card_image_of_injective _ inj,card_image_of_injective _ inj];exact heavy)
  exact ⟨f x,mem_image_of_mem _ hx,(rescale_hit hl E c _).mp (by rwa [inv])⟩

end
end EpsNets3D.Transversals.Weak
