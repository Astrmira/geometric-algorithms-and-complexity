module

public import EpsNetsAnalysis.Transversals.Matching.Scan

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {A F : Graph I} {a b c i j k s t x y z : I}

namespace Matching

variable {M N : Matching A} {l : List I}

/-- 将局部最优条件拆成至多五个原配对的不可增广判据。 -/
theorem no1 (h : M.Local) (a₀ : M.p s = s) (a₁ : M.p t = t) (a₂ : s ≠ t)
    (ui : M.p i ≠ i)

    (e0 : i ∈ A.adj s)
    (e1 : t ∈ A.adj (M.p i)) : False := by
  apply h s t [i] (by simp)
  refine ⟨a₀,a₁,a₂,?_,?_,?_⟩
  · simp [ui]
  · simp
  · simp only [link,e0,e1,and_self]

theorem no2 (h : M.Local) (a₀ : M.p s = s) (a₁ : M.p t = t) (a₂ : s ≠ t)
    (ui : M.p i ≠ i) (uj : M.p j ≠ j)
    (dij : M.separate i j)
    (e0 : i ∈ A.adj s)
    (e1 : j ∈ A.adj (M.p i))
    (e2 : t ∈ A.adj (M.p j)) : False := by
  apply h s t [i,j] (by simp)
  refine ⟨a₀,a₁,a₂,?_,?_,?_⟩
  · simp [ui,uj]
  · simp [dij]
  · simp only [link,e0,e1,e2,and_self]

theorem no3 (h : M.Local) (a₀ : M.p s = s) (a₁ : M.p t = t) (a₂ : s ≠ t)
    (ui : M.p i ≠ i) (uj : M.p j ≠ j) (uk : M.p k ≠ k)
    (dij : M.separate i j)
    (dik : M.separate i k)
    (djk : M.separate j k)
    (e0 : i ∈ A.adj s)
    (e1 : j ∈ A.adj (M.p i))
    (e2 : k ∈ A.adj (M.p j))
    (e3 : t ∈ A.adj (M.p k)) : False := by
  apply h s t [i,j,k] (by simp)
  refine ⟨a₀,a₁,a₂,?_,?_,?_⟩
  · simp [ui,uj,uk]
  · simp [dij,dik,djk]
  · simp only [link,e0,e1,e2,e3,and_self]

theorem no4 (h : M.Local) (a₀ : M.p s = s) (a₁ : M.p t = t) (a₂ : s ≠ t)
    (ui : M.p i ≠ i) (uj : M.p j ≠ j) (uk : M.p k ≠ k) (ua : M.p a ≠ a)
    (dij : M.separate i j)
    (dik : M.separate i k)
    (dia : M.separate i a)
    (djk : M.separate j k)
    (dja : M.separate j a)
    (dka : M.separate k a)
    (e0 : i ∈ A.adj s)
    (e1 : j ∈ A.adj (M.p i))
    (e2 : k ∈ A.adj (M.p j))
    (e3 : a ∈ A.adj (M.p k))
    (e4 : t ∈ A.adj (M.p a)) : False := by
  apply h s t [i,j,k,a] (by simp)
  refine ⟨a₀,a₁,a₂,?_,?_,?_⟩
  · simp [ui,uj,uk,ua]
  · simp [dij,dik,dia,djk,dja,dka]
  · simp only [link,e0,e1,e2,e3,e4,and_self]

theorem no5 (h : M.Local) (a₀ : M.p s = s) (a₁ : M.p t = t) (a₂ : s ≠ t)
    (ui : M.p i ≠ i) (uj : M.p j ≠ j) (uk : M.p k ≠ k) (ua : M.p a ≠ a) (ub : M.p b ≠ b)
    (dij : M.separate i j)
    (dik : M.separate i k)
    (dia : M.separate i a)
    (dib : M.separate i b)
    (djk : M.separate j k)
    (dja : M.separate j a)
    (djb : M.separate j b)
    (dka : M.separate k a)
    (dkb : M.separate k b)
    (dab : M.separate a b)
    (e0 : i ∈ A.adj s)
    (e1 : j ∈ A.adj (M.p i))
    (e2 : k ∈ A.adj (M.p j))
    (e3 : a ∈ A.adj (M.p k))
    (e4 : b ∈ A.adj (M.p a))
    (e5 : t ∈ A.adj (M.p b)) : False := by
  apply h s t [i,j,k,a,b] (by simp)
  refine ⟨a₀,a₁,a₂,?_,?_,?_⟩
  · simp [ui,uj,uk,ua,ub]
  · simp [dij,dik,dia,dib,djk,dja,djb,dka,dkb,dab]
  · simp only [link,e0,e1,e2,e3,e4,e5,and_self]

end Matching

end
end EpsNets3D.Transversals.NetGraph
