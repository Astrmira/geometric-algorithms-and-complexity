module

public import EpsNetsAnalysis.Transversals.Packet.Box

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


open Filter Topology

variable [Fintype Ω] [Fintype A] {D : Roll A A Ω}

theorem apart_eventually {f : A → ℝ} (g : Function.Injective f) :
    ∀ᶠ ε in 𝓝[>] (0:ℝ), ∀ x y,x ≠ y → 2*ε ≤ |f x-f y| := by
  refine eventually_all.mpr fun x => eventually_all.mpr fun y => ?_
  by_cases e : x=y
  · exact Eventually.of_forall fun _ n => (n e).elim
  exact (away _ _ (g.ne e)).mono fun _ u _ => u

theorem bounded_eventually (f : A → ℝ) :
    ∀ᶠ R in atTop, ∀ x,|f x| ≤ R/4 :=
  eventually_all.mpr fun x => (eventually_ge_atTop (4*|f x|)).mono fun _ h => by linarith

theorem letters (h : FiniteCode D) : Nonempty (Letters D) := by
  obtain ⟨X,Y,E,u,v,g,f⟩ := h
  have t := eventually_all.mpr fun z => eventually_all.mpr fun x =>
    eventually_all.mpr fun y => eventually_all.mpr fun i => stable (f z x y i)
  have t0 : ∀ᶠ ε in 𝓝[>] (0:ℝ), ε < 1 := mem_nhdsWithin_of_mem_nhds (gt_mem_nhds zero_lt_one)
  obtain ⟨μ,p,q,a,b,e⟩ := (Wire.tiny_pos.and (t0.and
    ((apart_eventually u).and ((apart_eventually v).and t)))).exists
  have r := eventually_all.mpr fun z => eventually_all.mpr fun i =>
    box _ (g z i).1 (g z i).2
  obtain ⟨R,l,m,n,d⟩ := ((eventually_ge_atTop 4).and
    ((bounded_eventually X).and ((bounded_eventually Y).and r))).exists
  let Q := 4*R/μ
  exact ⟨⟨X,Y,E,μ,R,Q,p,q.le,l,(div_le_iff₀ p).mp le_rfl,
    (le_div_iff₀ p).mpr (by linarith),m,n,a,b,fun z i => (d z i).1,fun z i => (d z i).2,e⟩⟩

end
end EpsNets3D.Transversals.Packet
