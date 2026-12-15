module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenSlope

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}
variable {a b u w : I} {s : ℝ}

theorem rim_face (h : x ∈ rim v a b) : Face v {a,b,x} := by
  have e : ({a,b,x} : Finset I) = insert x {a,b} := by
    ext; simp only [mem_insert,mem_singleton];tauto
  rw [e]
  exact (mem_links.mp h).2

-- 暴露中间顶点 y 后，余子式关系把以 x 为首的三个正号传给其余三点。
theorem spread (hi : u ∈ rim v a b) (hj : y ∈ rim v a b) (hk : w ∈ rim v a b)
    (hx : x ∈ rim v a b) (xy : x ≠ y) (uy : u ≠ y) (wy : w ≠ y)
    (h₁ : 0 < delta v a b s x y w) (h₂ : 0 < delta v a b s x u y) :
    0 < delta v a b s u y w := by
  obtain ⟨p,h⟩ := rim_face hj
  have m := circuit v p a b x u y w
  rw [h.1 a (by simp),h.1 b (by simp),h.1 y (by simp)] at m
  have neg (i) (r : i ∈ rim v a b) (t : i ≠ y) : val v p i < 0 :=
    h.2 i (by simp [(rim_out r).1,(rim_out r).2,t])
  have E : val v p x * delta v a b s u y w = val v p u * delta v a b s x y w +
        val v p w * delta v a b s x u y := by
    unfold delta
    linear_combination s * m
  have lt : val v p x * delta v a b s u y w < 0 := by
    rw [E]
    exact add_neg (mul_neg_of_neg_of_pos (neg u hi uy) h₁)
      (mul_neg_of_neg_of_pos (neg w hk wy) h₂)
  by_contra! t
  exact lt.not_ge (mul_nonneg_of_nonpos_of_nonpos (neg x hx xy).le t)

theorem sector (g : Hull v) (ab : a ≠ b)
    (hx : x ∈ rim v a b) (hy : y ∈ rim v a b) (xy : x ≠ y)
    (e : Face v {a,b,x,y}) (hz : z ∈ rim v a b) (xz : x ≠ z) (yz : y ≠ z) :
    ∃ s : ℝ, s ≠ 0 ∧ ∃ r : ℕ → I,
      (∀ i, i+2 < (rim v a b).card → r i ∈ rim v a b ∧ r i ≠ x ∧ r i ≠ y ∧
        0 < delta v a b s x y (r i)) ∧
      (∀ i j, i < j → j+2 < (rim v a b).card → 0 < delta v a b s x (r i) (r j)) := by
  let s := br v a b x y z
  let U := ((rim v a b).erase x).erase y
  have size : U.card = (rim v a b).card-1-1 := by
    unfold U
    rw [card_erase_of_mem (mem_erase.mpr ⟨Ne.symm xy,hy⟩),card_erase_of_mem hx]
  have ok (i) (hu : i ∈ U) : i ∈ rim v a b ∧ i ≠ x ∧ i ≠ y := by
    simp only [U,mem_erase] at hu
    exact ⟨hu.2.2,hu.2.1,hu.1⟩
  have zx : z ∈ U := by simp [U,Ne.symm yz,Ne.symm xz,hz]
  have pos (i) (hu : i ∈ U) : 0 < delta v a b s x y i := by
    have non (j) (h : j ∈ U) : j ∉ ({a,b,x,y} : Finset I) := by
      obtain ⟨hr,l,r⟩ := ok j h
      simp [(rim_out hr).1,(rim_out hr).2,l,r]
    exact (g.one_side a b x y (rim_triple ab hx hy xy)).mp e z (non _ zx) i (non _ hu)
  let f i := delta v a b s x z i / delta v a b s x y i
  have test (i) (u : i ∈ U) (j) (w : j ∈ U) : f i < f j ↔ 0 < delta v a b s x i j :=
    compare_slope g x y z i j a b s (pos _ zx) (pos _ u) (pos _ w)
  have sn : s ≠ 0 := rim_ne g ab hx hy hz xy xz yz
  have inj (i) (u : i ∈ U) (j) (w : j ∈ U) (eq : f i = f j) : i = j := by
    by_contra ne
    have d := le_of_not_gt (mt (test i u j w).mpr eq.not_lt)
    have d' := le_of_not_gt (mt (test j w i u).mpr eq.not_gt)
    unfold delta at d d'
    rw [br_swap3 v a b x i j,mul_neg] at d'
    exact (mul_ne_zero sn (rim_ne g ab hx (ok _ u).1 (ok _ w).1 (ok _ u).2.1.symm
      (ok _ w).2.1.symm ne)) (by linarith)
  obtain ⟨r,hr,sm⟩ := order_list U f x inj
  refine ⟨s,sn,r,fun i n => ?_,fun i j l h => ?_⟩
  · have t := hr i (by omega)
    exact ⟨(ok _ t).1,(ok _ t).2.1,(ok _ t).2.2,pos _ t⟩
  exact (test _ (hr i (by omega)) _ (hr j (by omega))).mp (sm i j l (by omega))

end
end EpsNets3D.Transversals.Eleven
