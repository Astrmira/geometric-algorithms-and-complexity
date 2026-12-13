module

public import EpsNetsAnalysis.Transversals.Cluster.Pairs
public import EpsNetsAnalysis.Transversals.Hyperbolic.Cost

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

variable [NeZero m]

def copy : Disk m → Fin m
  | .inl (_,b) => b
  | .inr _ => 0

theorem isolated (d : Disk m) (p : Particle m) (l : blocks d p)
    (n : ¬full (idx d) p.1) : p=((data (idx d)).pivot,copy d) := by
  obtain ⟨g,t⟩ := l.resolve_left n
  refine Prod.ext g.2.symm ?_
  cases d with
  | inl a => exact t
  | inr u => exact False.elim t

theorem small (d : Disk m) (S : Finset (Particle m)) (h : ∀ i ∈ S,blocks d i) :
    S.card ≤ 6*m+1 := by
  let P := (univ.filter (full (idx d))) ×ˢ (univ : Finset (Fin m))
  have v : S ⊆ insert ((data (idx d)).pivot,copy d) P := by
    intro p k
    by_cases f : full (idx d) p.1
    · exact mem_insert_of_mem (mem_product.mpr ⟨mem_filter.mpr ⟨mem_univ _,f⟩,mem_univ _⟩)
    rw [isolated d p (h p k) f]
    exact mem_insert_self _ _
  have q : P.card ≤ 6*m := by
    rw [show P=(univ.filter (full (idx d))) ×ˢ (univ : Finset (Fin m)) by rfl,
      card_product,card_univ,Fintype.card_fin]
    exact Nat.mul_le_mul_right _ (size _)
  exact (card_le_card v).trans ((card_insert_le ..).trans (Nat.add_le_add_right q _))

theorem particles (m : ℕ) : Fintype.card (Particle m) = 28*m := by simp [Particle,Label]

theorem many (h : Spec R) (j : Node m) :
    22*m-1 ≤ (univ.filter (fun i : Particle m => R (.inl i) j)).card := by
  let S := (univ.filter (fun i : Particle m => R (.inl i) j))
  suffices g : Sᶜ.card ≤ 6*m+1 by
    rw [card_compl,particles] at g
    change _ ≤ S.card
    omega
  rcases j with j|d
  · have : Sᶜ=∅ := by ext; simp [S,h.group]
    simp [this]
  apply small d
  intro i t
  have z : ¬R (.inl i) (.inr d) := fun e => mem_compl.mp t (mem_filter.mpr ⟨mem_univ _,e⟩)
  exact not_not.mp (mt (h.test _ _).mpr z)

theorem upper (h : Spec R) : lp R ≤ 28*(m:ℝ)/(22*m-1) := by
  have p := Hyp.fraction (show 1 ≤ 22*m-1 by have := NeZero.pos m;omega) (many h)
  refine (Moment.fill_feasible Sum.inl_injective p).lp_le.trans_eq ?_
  rw [Moment.fill_sum Sum.inl_injective,sum_const,card_univ,particles,nsmul_eq_mul,mul_one_div,
    Nat.cast_sub (by have := NeZero.pos m;omega : 1 ≤ 22*m)]
  push_cast
  rfl

end
end EpsNets3D.Transversals.Cluster
