module

public import EpsNetsAnalysis.Transversals.Remaining.RecordTheorem
public import EpsNetsAnalysis.Transversals.Cluster.Limit

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Nav

-- 第十五章的单源上确界。点互异且避开原点，允许任意有限非空规模。
def sourceGaps : Set ℝ :=
  {z | ∃ (I : Type) (_ : Fintype I) (_ : Nonempty I) (v : I → Space 3),
    Function.Injective v ∧ Valid v ∧ gap (Eucl v) = z}

theorem gaps_above {x : ℝ} (h : x < 33/14) :
    ∃ z ∈ sourceGaps, x < z := by
  obtain ⟨m,v,e,i,_,a,_⟩ := Cluster.bound h
  exact ⟨_,⟨Cluster.Node m,inferInstance,inferInstance,v,i,e,rfl⟩,a⟩

-- 每个有限实例的上界严格，取上确界后只能写弱不等式。
theorem record_interval (eu : Euler3) (wel : Welzl3) (ct : FourColors) :
    33/14 ≤ sSup sourceGaps ∧ sSup sourceGaps ≤ 122/25 := by
  have b : 122/25 ∈ upperBounds sourceGaps := by
    rintro _ ⟨I,fi,ne,v,_,e,rfl⟩
    exact (records_upper eu wel ct e).le
  constructor
  · by_contra! h
    obtain ⟨z,hz,g⟩ := gaps_above h
    exact g.not_ge (le_csSup ⟨_,b⟩ hz)
  · obtain ⟨z,hz,_⟩ := gaps_above (show (0 : ℝ) < 33/14 by norm_num)
    exact csSup_le ⟨z,hz⟩ b

end
end EpsNets3D.Transversals.Records
