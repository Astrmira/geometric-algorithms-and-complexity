module

public import EpsNetsAnalysis.Transversals.Matching.End

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {A F : Graph I} {a b c i j k s t x y z : I}

namespace Matching

variable {M N : Matching A} {l : List I}


def w (M : Matching A) (F : Graph I) (y : I) : ℕ :=
  if M.Heavy F y then 2 else if M.Boost F y then 1 else 0

def incoming (M : Matching A) (F : Graph I) (x : I) :=
  ∑ y ∈ F.adj x, M.w F y

theorem weight_le (M : Matching A) (F : Graph I) (x : I) : M.w F x ≤ 2 := by
  unfold w
  split_ifs <;> decide

theorem nonlit (n : ¬M.Lit F y) : M.w F y = 0 := by
  unfold Lit at n
  simp only [w,ite_eq_right (not_or.mp n).1,ite_eq_right (not_or.mp n).2]

theorem Lit.used (g : M.Lit F y) (C : Compare M F) : M.p y ≠ y := (g.tip C).busy C

theorem Compare.zero (C : Compare M F) (b : 0 < M.u F (M.p y)) :
    M.incoming F y = 0 :=
  sum_eq_zero fun _ e => nonlit (C.nolight b e)

theorem Compare.exposed (C : Compare M F) (a : M.p x = x) : M.incoming F x = 0 := by
  apply sum_eq_zero
  intro y hy
  apply nonlit
  intro l
  have p := (l.tip C).nil
  have m : x ∈ M.loose F y := loose_iff.mpr ⟨(F.symm _ _).mp hy,a⟩
  exact (card_pos.mpr ⟨_,m⟩).ne' p

theorem Compare.limit (C : Compare M F) (x : I) :
    M.incoming F x + 2 * M.u F x ≤ 2 * (F.adj x).card := by
  have l : M.u F x = ∑ y ∈ F.adj x, if M.p y = y then 1 else 0 := by simp [u,loose]
  rw [incoming,l,mul_sum,← sum_add_distrib,show 2 * (F.adj x).card = ∑ _i ∈ F.adj x,(2:ℕ) by simp [mul_comm]]
  apply sum_le_sum
  intro y _
  by_cases e : M.p y = y
  · have n : ¬ M.Lit F y := fun g => g.used C e
    simp [nonlit n,e]
  · simpa [e] using M.weight_le F y

theorem Compare.sharp (C : Compare M F) (x : I) :
    M.incoming F x + M.u F x ≤ (F.adj x).card + (M.support F x).card := by
  have l : M.u F x = ∑ y ∈ F.adj x, if M.p y = y then 1 else 0 := by simp [u,loose]
  have g : (M.support F x).card = ∑ y ∈ F.adj x, if M.Heavy F y then 1 else 0 := by
    simp [support]
  have f : (F.adj x).card = ∑ _y ∈ F.adj x, (1:ℕ) := by simp
  rw [incoming,l,← sum_add_distrib,g,f,← sum_add_distrib]
  apply sum_le_sum
  intro y _
  by_cases e : M.p y = y
  · have n : ¬ M.Lit F y := fun v => v.used C e
    simp [nonlit n,e]
  · simp only [w,ite_eq_right e]
    split_ifs <;> decide

theorem some_lit (g : M.incoming F x ≠ 0) : ∃ y ∈ F.adj x, M.Lit F y := by
  by_contra! h
  exact g (sum_eq_zero fun y m => nonlit (h y m))

theorem light_sum (m₀ : y ∈ F.adj x) (a : ∀ j ∈ F.adj x, M.Lit F j → j = y) :
    M.incoming F x ≤ 2 := by
  unfold incoming
  rw [sum_eq_single_of_mem y m₀]
  · exact M.weight_le F y
  · intro z m n
    exact nonlit fun b => n (a z m b)

theorem Quiet.balance (q : M.Quiet F z) (C : Compare M F)
    (d : ∀ i, (F.adj i).card ≤ 4) :
    M.incoming F z + M.incoming F (M.p z) ≤ 8 := by
  have c := C.limit z
  have f := C.limit (M.p z)
  by_cases a : M.incoming F z = 0
  · have := d (M.p z);omega
  by_cases b : M.incoming F (M.p z) = 0
  · have := d z;omega
  obtain ⟨x,hx,m⟩ := some_lit a
  obtain ⟨y,hy,n⟩ := some_lit b
  have r := q.only C hx hy m n
  subst y
  have h : M.incoming F z ≤ 2 := light_sum hx fun _ e v => q.only C e hy v n
  have t : M.incoming F (M.p z) ≤ 2 := light_sum hy fun _ e v => (q.only C hx e m v).symm
  omega
end Matching

end
end EpsNets3D.Transversals.NetGraph
