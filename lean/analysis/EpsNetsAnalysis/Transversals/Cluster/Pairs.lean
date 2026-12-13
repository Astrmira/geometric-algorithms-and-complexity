module

public import EpsNetsAnalysis.Transversals.Cluster.Certificate
public import EpsNetsAnalysis.Transversals.Cluster.Targets

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

theorem disjoint (g : contact r i) : ¬ full r i := by
  have h := chart r i
  rw [ite_eq_left g] at h
  exact h.1

theorem singleton (e : Arc) (g : contact (key e) i) :
    blocks (.inl (e,a)) (i,b) ↔ b=a := by
  change (full (key e) i ∨ contact (key e) i ∧ b=a) ↔ _
  simp [disjoint g,g]

theorem distinct_particle (g : ∀ D, blocks D p ↔ blocks D q) : p=q := by
  rcases p with ⟨i,a⟩
  rcases q with ⟨j,b⟩
  by_cases h : i=j
  · subst j
    obtain ⟨e,o⟩ := singles i
    have t := (singleton e o).mp ((g (.inl (e,a))).mp ((singleton e o).mpr rfl))
    rw [t]
  obtain ⟨r,u,v⟩ := labels i j h
  have d := member _ _ ((g _).mp (choose_at a u))
  rw [idx_at] at d
  exact False.elim (v d)

theorem distinct_disk [NeZero m] (g : ∀ p, blocks D p ↔ blocks F p) : D=F := by
  have h : idx D=idx F := by
    by_contra t
    obtain ⟨i,n⟩ := rows _ _ t
    apply n
    constructor
    · intro v
      obtain ⟨a,u⟩ := occurs D 0 v
      exact member _ _ ((g _).mp u)
    intro v
    obtain ⟨a,u⟩ := occurs F 0 v
    exact member _ _ ((g _).mpr u)
  rcases D with ⟨e,a⟩|u <;> rcases F with ⟨f,b⟩|v
  · have q : e=f := Fin.ext (congrArg (fun r : Row => r.val) h)
    subst f
    have c : contact (key e) (data (key e)).pivot := ⟨regular _,rfl⟩
    have t := (singleton e c).mp ((g _).mp ((singleton e c (a:=a)).mpr rfl))
    rw [t]
  · exact (regular e h).elim
  · exact (regular f h.symm).elim
  simp

theorem joint (p q : Particle m) : ∃ d, blocks d p ∧ blocks d q := by
  obtain ⟨i,a⟩ := p
  obtain ⟨j,b⟩ := q
  obtain ⟨e,h,g,k⟩ := pairs i j
  by_cases f : full (key e) i
  · exact ⟨.inl (e,b),Or.inl f,g.imp id fun v => ⟨v,rfl⟩⟩
  have l : full (key e) j := g.resolve_right fun t =>
    f (k ((h.resolve_left f).2.symm.trans t.2))
  exact ⟨.inl (e,a),h.imp id fun v => ⟨v,rfl⟩,Or.inl l⟩

theorem mixed (p : Particle m) (D : Disk m) : ∃ F,blocks F p ∧ sign D ≠ sign F := by
  obtain ⟨r,h,g⟩ := direction p.1 (sign D)
  exact ⟨instanceAt r p.2,choose_at _ h,by rw [sign,sign,idx_at];exact g.symm⟩

end
end EpsNets3D.Transversals.Cluster
