module

public import EpsNetsAnalysis.Transversals.Proof17.ShallowAsymptotic

@[expose] public section
namespace EpsNets3D.Transversals.Records.PairDepth
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Peel
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}
  {r m : ℕ} {b : Selector v} {T : Parts A 3}

def homogenize (v : A → Space 3) (p : A) : Space 3 × ℝ := (v p,1)

def original (g : General v univ) : Chart 3 (homogenize v) univ where
  rank := by simp [Module.finrank_prod,finrank_euclideanSpace]
  base := LinearMap.snd ..
  unit _ _ := rfl
  assigns T h t f := by
    obtain ⟨⟨x,r⟩,e⟩ := g T h t f
    exact ⟨(innerSL ℝ x).toLinearMap.comp (LinearMap.fst ..) + r • (LinearMap.snd ..),
      fun i m => by simpa [homogenize,eval] using e i m⟩

theorem support_site (g : General v univ) (m : 4 ≤ Fintype.card A)
    (b : Selector v) (u : T.val ∈ counts 3 k (homogenize v) univ) :
    (high b T).card < k ∨ (low b T).card < k := by
  obtain ⟨_,_,f,p,h,c⟩ := counted.mp u
  obtain ⟨x,l⟩ := card_pos.mp (show 0 < T.val.card by rw [size_part];decide)
  let a : Score := f.comp (LinearMap.inl ℝ (Space 3) ℝ)
  have z (y : Space 3) (r : ℝ) : f (y,r) = a y + r*f (0,1) := by
    conv_lhs => rw [show (y,r) = (y,0) + r • ((0,1):Space 3 × ℝ) by simp]
    rw [map_add,map_smul,smul_eq_mul]
    rfl
  have y (i : A) : f (homogenize v i) = a (v i) + f (0,1) := by
    rw [homogenize,z,one_mul]
  have e := h _ l
  rw [y] at e
  have n : a ≠ 0 := by
    intro q
    rw [q,LinearMap.zero_apply,zero_add] at e
    apply p
    apply LinearMap.ext
    rintro ⟨t,u⟩
    rw [z,q,e]
    simp
  have s (i) (j : i ∈ T.val) : a (v i) = a (v x) := by
    have t := h _ j
    rw [y] at t
    linarith
  have d (i) (j : i ∉ T.val) : a (v i) ≠ a (v x) := by
    intro w
    have v0 : insert i T.val ⊆ Flat v a (a (v x)) := by
      intro k r
      exact mem_filter.mpr ⟨mem_univ _,(mem_insert.mp r).elim (by rintro rfl;exact w) (s k)⟩
    have b := (card_le_card v0).trans (flat_size g n _)
    rw [card_insert_of_notMem j,size_part] at b
    omega
  have r : above (homogenize v) univ f = topAt v x a := by
    ext i;simp only [above,topAt,mem_filter,y,mem_univ,true_and];constructor <;> intro <;> linarith
  rw [r] at c
  rcases layer_turn g m b T x s d with t|t
  · left;rwa [← t]
  right;rwa [← t]

end
end EpsNets3D.Transversals.Records.PairDepth
