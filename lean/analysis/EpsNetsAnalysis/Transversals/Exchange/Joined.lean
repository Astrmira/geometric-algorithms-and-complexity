module

public import EpsNetsAnalysis.Transversals.Exchange.Round

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A B Ω Ψ : Type} [Fintype A] [Fintype B] [Fintype Ω] [Fintype Ψ]
    [DecidableEq A] [DecidableEq B]


namespace Round
theorem Valid.join {G : Round A Ω} {F : Round B Ψ} {b : 64 ≤ H}
    (g : G.Valid H d t b) (f : F.Valid H r t b) : (G.join F).Valid H (d+r) t b := by
  obtain ⟨a,⟨P,p,u⟩,v,e,z⟩ := g
  obtain ⟨l,⟨Q,q,w⟩,j,h,m⟩ := f
  refine ⟨by rw [Fintype.card_prod,a,l,pow_add],⟨_,p.join q,?_⟩,?_,?_,?_⟩
  · rintro ⟨x,y⟩
    exact ⟨_,_,fun i => u (x i),fun i => w (y i),rfl⟩
  · rw [Nat.cast_add,add_div]
    exact v.join j
  · intro k a c
    have r := exp_pair G.stage.law F.stage.law
      (fun i x => G.bound H k d t (row c i) x)
      (fun x i y => F.bound H k r t (Stage.through G.stage x c i) y)
      (fun _ => e k a _) (fun _ _ => h k a _)
    apply le_trans _ r
    apply Law.avg_le
    rintro ⟨x,y⟩
    exact (congrArg Real.exp (join_bound G F c x y)).le
  rintro k b ⟨x,y⟩ c s
  rw [join_net]
  apply le_trans _ (add_le_add (sum_le_sum (s:=univ) fun i _ => z k b (x i) (row c i) (row s i))
    (sum_le_sum (s:=univ) fun i _ => m k b (y i) (mid (G.stage.chip ∘ x) c i)
      (step (G.stage.chip ∘ x) c s i)))
  simp only [sum_const,card_univ,nsmul_eq_mul,Fintype.card_prod,Nat.cast_add,Nat.cast_mul]
  exact le_of_eq (by ring)
end Round

end
end EpsNets3D.Transversals.Exchange
